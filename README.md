# HBT Pub Snooker

## tasks

### apply

directory: stack
environment: AWS_PROFILE=snooker

```shell
terraform apply -var-file=tfvars/dev.auto.tfvars -auto-approve
```

### build-cmd

```shell
go run ./scripts/build-cmd --zip
```

### build-ui

directory: src

```shell
npm run build
```

### format

requires: format-ts, format-tf

### format-tf

directory: stack

```shell
terraform fmt --recursive
```

### format-ts

directory: src

```shell
npm run format
```

### init

directory: stack
environment: AWS_PROFILE=snooker

```shell
terraform init -backend-config=tfvars/dev.backend.tfvars
```

### lint

directory: src

```
npm run lint
```

### plan

directory: stack
environment: AWS_PROFILE=snooker

```shell
terraform plan -var-file=tfvars/dev.auto.tfvars
```

### push-config

environment: AWS_PROFILE=snooker
directory: stack

```shell
aws s3 cp tfvars/dev.auto.tfvars s3://snooker-dev-state-20260609104639313100000001
aws s3 cp tfvars/dev.backend.tfvars s3://snooker-dev-state-20260609104639313100000001
```

### pull-config

environment: AWS_PROFILE=snooker
directory: stack

```shell
mkdir -p tfvars
aws s3 cp s3://snooker-dev-state-20260609104639313100000001/dev.auto.tfvars tfvars/
aws s3 cp s3://snooker-dev-state-20260609104639313100000001/dev.backend.tfvars tfvars/
```

### sast

```shell
wget -O .golangci.json https://raw.githubusercontent.com/ockendenjo/actions/refs/heads/main/.golangci.json
golangci-lint run
govulncheck ./...
```

### start

directory: src

```shell
npm run start
```

### test

```shell
go test -json $(go list ./... | grep -v /e2e) | tparse
```
