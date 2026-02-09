package com.amazonclone.backend;

import com.amazonclone.backend.model.Product;
import com.amazonclone.backend.model.User;
import com.amazonclone.backend.repository.ProductRepository;
import com.amazonclone.backend.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public DataInitializer(ProductRepository productRepository, UserRepository userRepository) {
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            User user = new User();
            user.setUsername("user");
            user.setPassword("password");
            user.setEmail("user@example.com");
            userRepository.save(user);
        }

        if (productRepository.count() == 0) {
            productRepository.save(new Product(null,
                    "2021 Apple MacBook Pro (16-inch, Apple M1 Pro chip with 10‑core CPU and 16‑core GPU, 16GB RAM, 512GB SSD) - Space Gray",
                    "The most powerful MacBook Pro ever is here. With the blazing-fast M1 Pro or M1 Max chip — the first Apple silicon designed for pros — you get groundbreaking performance and amazing battery life. Add to that a stunning Liquid Retina XDR display, the best camera and audio ever in a Mac notebook, and all the ports you need. The first notebook of its kind, this MacBook Pro is a beast.",
                    2499.00,
                    "https://m.media-amazon.com/images/I/61aUBxqc5PL._AC_SL1500_.jpg",
                    4.8, 1250));

            productRepository.save(new Product(null,
                    "Sony WH-1000XM4 Wireless Noise Cancelling Overhead Headphones with Mic for Phone-Call and Alexa Voice Control, Black",
                    "Industry-leading noise canceling with Dual Noise Sensor technology. Next-level music with Edge-AI, co-developed with Sony Music Studios Tokyo. Up to 30-hour battery life with quick charging (10 min charge for 5 hours of playback). Touch Sensor controls to pause/play/skip tracks, control volume, activate your voice assistant, and answer phone calls.",
                    348.00,
                    "https://m.media-amazon.com/images/I/71o8Q5XJS5L._AC_SL1500_.jpg",
                    4.7, 540));

            productRepository.save(new Product(null,
                    "Samsung Galaxy S22 Ultra 5G (Phantom Black, 12GB, 256GB Storage) + Samsung Galaxy Watch4",
                    "The first Galaxy S with embedded S Pen. Write comfortably like pen on paper, turn quick notes into legible text and use Air Actions to control your phone remotely. Improved latency in Samsung Notes makes every pen stroke feel as natural as ink on paper — and you can convert those hastily written ideas into legible text.",
                    1199.99,
                    "https://m.media-amazon.com/images/I/61VsF+Nf3GL._AC_SL1000_.jpg",
                    4.6, 890));

            productRepository.save(new Product(null,
                    "Instant Pot Duo 7-in-1 Electric Pressure Cooker, Slow Cooker, Rice Cooker, Steamer, Sauté, Yogurt Maker, Warmer & Sterilizer, 6 Quart",
                    "7-IN-1 FUNCTIONALITY: Pressure cook, slow cook, rice cooker, yogurt maker, steamer, sauté pan and food warmer. QUICK ONE-TOUCH COOKING: 13 customizable Smart Programs for pressure cooking ribs, soups, beans, rice, poultry, yogurt, desserts and more.",
                    89.00,
                    "https://m.media-amazon.com/images/I/71WtwEvYDOS._AC_SL1500_.jpg",
                    4.7, 145000));
        }
    }
}
