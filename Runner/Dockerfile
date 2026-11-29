# Code runner image: Node.js for the runner itself, plus the compilers and interpreters students use.
FROM node:22-bookworm-slim

RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        python3 \
        gcc \
        g++ \
        libc6-dev \
        openjdk-17-jdk-headless \
        procps \
    && rm -rf /var/lib/apt/lists/*

# One unprivileged user per slot (RUNNER_SLOTS, default 4; make more users if you raise it).
# Student code runs as these users, never as root.
RUN for i in 0 1 2 3 4 5 6 7; do \
        uid=$((2000 + i)); \
        groupadd --gid "$uid" "run$i" && useradd --uid "$uid" --gid "$uid" --no-create-home --shell /usr/sbin/nologin "run$i"; \
    done

WORKDIR /runner
COPY *.js ./

ENV PORT=2358
EXPOSE 2358

# Runs as root only so it can start each program as a slot user; Docker Compose drops
# every other root power (see cap_drop / cap_add in docker-compose.yml).
CMD ["node", "server.js"]
