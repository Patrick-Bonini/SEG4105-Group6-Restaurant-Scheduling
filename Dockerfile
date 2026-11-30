FROM python:3.12-slim

WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

# The manifest declares no third-party dependencies; no package install is needed.
COPY pyproject.toml ./
COPY server.py ./
COPY public/ ./public/

USER 10001:10001
EXPOSE 8080
CMD ["python", "server.py"]
