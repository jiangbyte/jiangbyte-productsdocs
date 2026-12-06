.DEFAULT_GOAL := help

ROOT_DIR := $(dir $(abspath $(lastword $(MAKEFILE_LIST))))
ARGS ?=
COMMIT_MESSAGE ?= chore: update productsdocs

GIT_COMMIT_COMMAND = cd "$(ROOT_DIR)" && git add -A && if git diff --cached --quiet; then echo "No changes to commit."; else git commit -m "$(COMMIT_MESSAGE)"; fi
GIT_PUSH_COMMAND = cd "$(ROOT_DIR)" && git push

.PHONY: help install dev build preview deploy deploy-g git

help:
	@printf '%s\n' \
		'Usage:' \
		'  make help          Show this help' \
		'  make install       pnpm install' \
		'  make dev           Local Astro dev server' \
		'  make build         Static build → dist/' \
		'  make preview       Preview dist/' \
		'  make deploy        Build + rsync to VPS (pnpm run deploy)' \
		'  make deploy ARGS=-g  Commit+push, then deploy' \
		'  make deploy-g      Same as deploy ARGS=-g' \
		'  make git           Stage, commit, and push' \
		'' \
		'Deploy uses scripts/deploy.sh → SSH Host jiangbyte,' \
		'remote /opt/nginx-gateway/sites/products.' \
		'Override: DEPLOY_SSH_HOST / DEPLOY_REMOTE_DIR / DEPLOY_DIST_DIR.' \
		'' \
		'Use «pnpm run deploy» or «make deploy»; do NOT use bare «pnpm deploy»' \
		'(pnpm opaque package-deploy command).' \
		'GNU make cannot parse «make deploy -g»; use ARGS=-g or deploy-g.'

install:
	cd "$(ROOT_DIR)" && pnpm install

dev:
	cd "$(ROOT_DIR)" && pnpm dev

build:
	cd "$(ROOT_DIR)" && pnpm build

preview:
	cd "$(ROOT_DIR)" && pnpm preview

git:
	@$(GIT_COMMIT_COMMAND)
	@$(GIT_PUSH_COMMAND)

deploy: $(if $(filter -g,$(ARGS)),git)
	cd "$(ROOT_DIR)" && pnpm run deploy

deploy-g: git
	cd "$(ROOT_DIR)" && pnpm run deploy
