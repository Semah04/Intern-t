package tn.esprit.internitserveur;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.PropertySource;
import org.springframework.scheduling.annotation.EnableScheduling;

import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
//import tn.esprit.internitserveur.websocket.WebSocketHandler;

@EnableScheduling
@SpringBootApplication
@PropertySource("classpath:application.properties")
public class InternItServeurApplication implements WebMvcConfigurer {



    public static void main(String[] args) {
        SpringApplication.run(InternItServeurApplication.class, args);
        System.out.println("everything is ok !!");
    }

@Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        registry.addResourceHandler("/uploads/**")
                .addResourceLocations("file:C:/Omar/GitHub/InternIt/serveur/src/main/resources/uploads/");
    }


}
