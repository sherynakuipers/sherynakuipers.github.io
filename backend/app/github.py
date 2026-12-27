import os
import time

import httpx


class GitHubService:
    API_URL = "https://api.github.com"
    CACHE_SECONDS = 60 * 60
    RETRY_SECONDS = 60
    MAX_REPOS = 6

    def __init__(self, username: str, transport: httpx.BaseTransport | None = None):
        self.username = username
        self._transport = transport
        self._profile: dict | None = None
        self._expires = 0.0

    def get_profile(self) -> dict:
        now = time.monotonic()
        if self._profile and now < self._expires:
            return self._profile

        try:
            self._profile = self._fetch_profile()
            self._expires = now + self.CACHE_SECONDS
        except httpx.HTTPError:
            if not self._profile:
                raise
            self._expires = now + self.RETRY_SECONDS

        return self._profile

    def _fetch_profile(self) -> dict:
        with httpx.Client(
            base_url=self.API_URL, timeout=5, transport=self._transport
        ) as client:
            user = self._get(client, f"/users/{self.username}")
            repos = self._get(
                client, f"/users/{self.username}/repos", sort="pushed", per_page=100
            )

        own_repos = [repo for repo in repos if not repo["fork"]]
        return {
            "username": user["login"],
            "name": user["name"],
            "bio": user["bio"],
            "avatarUrl": user["avatar_url"],
            "url": user["html_url"],
            "repoCount": user["public_repos"],
            "repos": [self._to_repo(repo) for repo in own_repos[: self.MAX_REPOS]],
        }

    @staticmethod
    def _get(client: httpx.Client, path: str, **params):
        return client.get(path, params=params).raise_for_status().json()

    @staticmethod
    def _to_repo(repo: dict) -> dict:
        return {
            "name": repo["name"],
            "description": repo["description"],
            "url": repo["html_url"],
            "language": repo["language"],
            "stars": repo["stargazers_count"],
        }


github = GitHubService(os.getenv("GITHUB_USERNAME", "sherynakuipers"))
