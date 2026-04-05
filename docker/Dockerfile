FROM node:22-alpine

WORKDIR /app

RUN npm i -g serve @runtime-env/cli

COPY dist dist
COPY .runtimeenvschema.json .runtimeenvschema.json

# Define env default values
ENV KYRA_UI_OIDC_AUTHORITY_URL="https://change.me/auth"
ENV KYRA_UI_OIDC_CLIENT_ID="kyra-ui-spa"
ENV PORT=3000

EXPOSE ${PORT}

CMD ["sh", "-c", "npx -p @runtime-env/cli runtime-env gen-js --output-file dist/runtime-env.js && serve -s dist -l $PORT"]