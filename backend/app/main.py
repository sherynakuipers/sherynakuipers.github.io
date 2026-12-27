import httpx
from fastapi import FastAPI, HTTPException

from app.github import github

app = FastAPI()


@app.get("/api/github")
def read_github():
    try:
        return github.get_profile()
    except httpx.HTTPError as error:
        raise HTTPException(502, "GitHub is unavailable") from error
