package com.shopify.plugin.controller;

import com.shopify.plugin.service.ShopifyAuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final ShopifyAuthService authService;

    public AuthController(ShopifyAuthService authService) {
        this.authService = authService;
    }

    // Step 1: Generate OAuth install URL for a shop
    @GetMapping("/install")
    public ResponseEntity<Map<String, String>> install(@RequestParam String shop) {
        String installUrl = authService.buildInstallUrl(shop);
        return ResponseEntity.ok(Map.of("installUrl", installUrl));
    }

    // Step 2: Shopify redirects here after merchant approves
    @GetMapping("/callback")
    public ResponseEntity<Map<String, Object>> callback(
            @RequestParam String code,
            @RequestParam String shop,
            @RequestParam(required = false) String state) {
        // In production: exchange `code` for access token via Shopify API
        // For demo, we simulate a token
        String simulatedToken = "demo_token_" + shop.replace(".myshopify.com", "");
        authService.saveStore(shop, simulatedToken);

        return ResponseEntity.ok(Map.of(
                "message", "App installed successfully",
                "shop", shop,
                "status", "connected"
        ));
    }

    // Check if a shop is connected
    @GetMapping("/status")
    public ResponseEntity<Map<String, Object>> status(@RequestParam String shop) {
        return authService.getStore(shop)
                .map(store -> ResponseEntity.ok(Map.<String, Object>of(
                        "connected", true,
                        "shop", store.getShopDomain(),
                        "installedAt", store.getInstalledAt()
                )))
                .orElse(ResponseEntity.ok(Map.of("connected", false)));
    }
}
