# The app image (F-59 IP-1, ADR-052): the Go binary and the web build on the
# pinned distroless base, nothing else (no Caddy, Caddyfile, settings or data).
# Built by `make image` (CI: once per run, pushed unchanged on a vX.Y.Z tag) and
# by compose.build.yaml for self-builders. Build context: the repository root,
# filtered by Dockerfile.dockerignore. Platform: linux/amd64 only. Builder
# versions equal go.mod's toolchain and src/web/.nvmrc; `make docker-check` enforces both.

FROM node:26-bookworm@sha256:893ea48106e988a5f91e69629d6472600daa9d0494adf7db87eb0b886ce82255 AS web
WORKDIR /src
COPY Makefile ./
COPY src/web src/web
RUN make build-web

FROM golang:1.27.4-bookworm@sha256:ce59b41415e2524ae99926fe1f37ce48ba8c194dcbd2a56a65436cdcefa2bd34 AS go
ARG VERSION=unknown
WORKDIR /src
COPY Makefile ./
COPY src/server src/server
RUN make VERSION="$VERSION" build-server
COPY --from=web /src/build/web build/web
# The attribution list into about.html (F-29 AB-5): needs the web build, the binary, the module
# cache, the Caddyfile (CSP origins) and compose.yaml (the Caddy minor).
COPY deploy/Caddyfile deploy/compose.yaml deploy/
RUN make attributions precompress-assets && chmod -R a+rX build && chmod 755 build/workout-explorer

# gcr.io/distroless/static-debian13:nonroot (multi-arch index digest); a bump is a reviewed change
# and must keep tools/attributions/sources.json's package list (`make docker-check`).
FROM gcr.io/distroless/static-debian13:nonroot@sha256:8ce6dd87e9823c5b48dcfb2c8604714ccb351ce59607327bcc4957448da279b5
ARG VERSION=unknown
ARG REVISION=unknown
ARG SOURCE=https://github.com/b0wter/WorkoutExplorer
LABEL org.opencontainers.image.source=$SOURCE \
      org.opencontainers.image.version=$VERSION \
      org.opencontainers.image.revision=$REVISION \
      org.opencontainers.image.licenses=AGPL-3.0-only \
      org.opencontainers.image.title=workout-explorer
COPY --from=go /src/build/workout-explorer /srv/workout-explorer/bin/
COPY --from=go /src/build/web /srv/workout-explorer/web
COPY LICENSE /srv/workout-explorer/LICENSE
USER 10001:10001
ENTRYPOINT ["/srv/workout-explorer/bin/workout-explorer"]
