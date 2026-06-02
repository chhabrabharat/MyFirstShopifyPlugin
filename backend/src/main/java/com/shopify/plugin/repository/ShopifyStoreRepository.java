package com.shopify.plugin.repository;

import com.shopify.plugin.model.ShopifyStore;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ShopifyStoreRepository extends JpaRepository<ShopifyStore, Long> {
    Optional<ShopifyStore> findByShopDomain(String shopDomain);
}
