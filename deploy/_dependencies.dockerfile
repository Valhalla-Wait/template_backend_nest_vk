FROM node:18.17.1-buster AS dependencies
WORKDIR /opt

COPY package.json .yarnr[c] yarn.loc[k] ./
RUN yarn --frozen-lockfile

COPY . .