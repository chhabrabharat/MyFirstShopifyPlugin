package com.shopify.plugin.service;

import com.shopify.plugin.model.ShopifyStore;
import com.shopify.plugin.repository.ShopifyStoreRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class ShopifyAuthService {

    @Value("${shopify.api.key}")
    private String apiKey;

    @Value("${shopify.api.secret}")
    private String apiSecret;

    @Value("${shopify.scopes}")
    private String scopes;

    @Value("${shopify.redirect-uri}")
    private String redirectUri;

    private final ShopifyStoreRepository storeRepository;

    public ShopifyAuthService(ShopifyStoreRepository storeRepository) {
        this.storeRepository = storeRepository;
    }

    public String buildInstallUrl(String shop) {
        return "https://" + shop + "/admin/oauth/authorize" +
               "?client_id=" + apiKey +
               "&scope=" + scopes +
               "&redirect_uri=" + redirectUri +
               "&state=nonce123";
    }

    public ShopifyStore saveStore(String shop, String accessToken) {
        ShopifyStore store = storeRepository.findByShopDomain(shop)
                .orElse(new ShopifyStore());
        store.setShopDomain(shop);
        store.setAccessToken(accessToken);
        store.setInstalledAt(LocalDateTime.now().toString());
        return storeRepository.save(store);
    }

    public Optional<ShopifyStore> getStore(String shop) {
        return storeRepository.findByShopDomain(shop);
    }
}
