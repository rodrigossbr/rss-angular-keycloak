# Optimized Keycloak 26 image for Google Cloud Run (Always Free Tier)
# Pre-builds Quarkus with in-memory dev-mem DB, local cache (single instance), and baked RssRealm.

FROM quay.io/keycloak/keycloak:26.0.0 AS builder

ENV KC_DB=dev-mem
ENV KC_CACHE=local
ENV KC_HEALTH_ENABLED=true
ENV KC_HTTP_RELATIVE_PATH=/

RUN /opt/keycloak/bin/kc.sh build

FROM quay.io/keycloak/keycloak:26.0.0

COPY --from=builder /opt/keycloak/ /opt/keycloak/
COPY realm-export.json /opt/keycloak/data/import/realm.json

ENV KC_DB=dev-mem
ENV KC_CACHE=local
ENV KC_HTTP_ENABLED=true
ENV KC_HTTP_PORT=8080
ENV KC_PROXY_HEADERS=xforwarded
ENV KC_HOSTNAME_STRICT=false
ENV KC_HEALTH_ENABLED=true

EXPOSE 8080

ENTRYPOINT ["/opt/keycloak/bin/kc.sh", "start", "--optimized", "--import-realm"]
