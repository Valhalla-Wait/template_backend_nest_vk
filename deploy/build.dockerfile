# syntax = edrevo/dockerfile-plus
INCLUDE+ deploy/_dependencies.dockerfile

# Build
FROM node:18.17.1-buster as build
WORKDIR /opt
COPY --from=dependencies /opt ./
RUN yarn build
RUN echo "{ \"date\": \"$(date +'%Y-%m-%d %H:%M')\", \"version\": \"$(node -p "require('./package.json').version")\" }" > release-info.json
RUN echo 'if [ "$APP_ENV" ]; then echo "$APP_ENV" | tr " " "\n" > .env; fi' > prestart.sh

# Deploy
FROM node:18.17.1-buster AS deploy

RUN chmod 777 /opt
RUN useradd -m docker-node

COPY --from=build /opt/dist/ /opt/dist/
COPY --from=build /opt/node_modules/ /opt/node_modules/

COPY --from=build /opt/prestart.sh /opt/prestart.sh
COPY --from=build /opt/package.json /opt/package.json
COPY --from=build /opt/release-info.json /opt/release-info.json

RUN chmod +x /opt/prestart.sh

USER docker-node
WORKDIR /opt

CMD sh /opt/prestart.sh && npm run start:prod
