# syntax = edrevo/dockerfile-plus
INCLUDE+ deploy/_dependencies.dockerfile

FROM node:18.17.1-buster as linting
WORKDIR /opt
COPY --from=dependencies /opt ./
RUN yarn lint && yarn type-check
