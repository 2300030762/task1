package com.onlinegrocery.backend;

import com.onlinegrocery.backend.model.Crop;
import com.onlinegrocery.backend.repository.CropRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private final CropRepository cropRepository;

    public DataInitializer(CropRepository cropRepository) {
        this.cropRepository = cropRepository;
    }

    @Override
    public void run(String... args) {
        if (cropRepository.count() == 0) {
            cropRepository.saveAll(List.of(
                new Crop("Tomato", "Ramesh", "Tadepalli", "Guntur", 500, 25, "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400"),
                new Crop("Chilli", "Suresh", "Mangalagiri", "Guntur", 200, 80, "https://images.pexels.com/photos/1835753/pexels-photo-1835753.jpeg?auto=compress&cs=tinysrgb&w=400"),
                new Crop("Banana", "Venkat", "Vijayawada", "Krishna", 1000, 18, "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400"),
                new Crop("Rice", "Krishna", "Tenali", "Guntur", 2000, 45, "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400"),
                new Crop("Lemon", "Anil", "Bapatla", "Guntur", 300, 60, "https://images.pexels.com/photos/1414130/pexels-photo-1414130.jpeg?auto=compress&cs=tinysrgb&w=400"),
                new Crop("Onion", "Mohan", "Eluru", "West Godavari", 800, 30, "https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=400"),
                new Crop("Potato", "Rajesh", "Tadepalli", "Guntur", 1200, 28, "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400"),
                new Crop("Green Chilli", "Lakshmi", "Mangalagiri", "Guntur", 150, 90, "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400"),
                new Crop("Brinjal", "Venkatesh", "Tenali", "Guntur", 400, 35, "https://images.unsplash.com/photo-1659261200433-ec0d2f7d99d5?w=400"),
                new Crop("Carrot", "Padma", "Vijayawada", "Krishna", 350, 40, "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400"),
                new Crop("Cabbage", "Raju", "Guntur", "Guntur", 600, 22, "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=400"),
                new Crop("Cauliflower", "Sita", "Bapatla", "Guntur", 250, 38, "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Cauliflower.jpg/640px-Cauliflower.jpg"),
                new Crop("Lady Finger", "Kumar", "Mangalagiri", "Guntur", 180, 45, "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Okra_Fruit.jpg/640px-Okra_Fruit.jpg"),
                new Crop("Capsicum", "Divya", "Tadepalli", "Guntur", 220, 55, "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400"),
                new Crop("Cucumber", "Naresh", "Eluru", "West Godavari", 450, 20, "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=400"),
                new Crop("Beans", "Suresh", "Vijayawada", "Krishna", 300, 48, "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?w=400"),
                new Crop("Sweet Potato", "Anitha", "Tenali", "Guntur", 500, 32, "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Sweet_potato_%28Ipomoea_batatas%29.jpg/640px-Sweet_potato_%28Ipomoea_batatas%29.jpg"),
                new Crop("Coriander", "Madhu", "Guntur", "Guntur", 80, 120, "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Coriander_leaves.jpg/640px-Coriander_leaves.jpg"),
                new Crop("Mango", "Ramesh", "Nuzvid", "Krishna", 800, 70, "https://images.unsplash.com/photo-1553279768-865429fa0078?w=400"),
                new Crop("Papaya", "Sita", "Tadepalli", "Guntur", 400, 30, "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400"),
                new Crop("Orange", "Kiran", "Vijayawada", "Krishna", 600, 55, "https://images.unsplash.com/photo-1547514701-42782101795e?w=400"),
                new Crop("Apple", "Divya", "Guntur", "Guntur", 350, 150, "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400"),
                new Crop("Grapes", "Anil", "Tenali", "Guntur", 250, 90, "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=400"),
                new Crop("Pomegranate", "Lakshmi", "Bapatla", "Guntur", 200, 130, "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=400"),
                new Crop("Watermelon", "Naresh", "Eluru", "West Godavari", 1000, 18, "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400"),
                new Crop("Guava", "Padma", "Mangalagiri", "Guntur", 300, 40, "https://images.unsplash.com/photo-1581375074612-d1fd0e661aeb?w=400"),
                new Crop("Pineapple", "Venkatesh", "Vijayawada", "Krishna", 350, 45, "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=400"),
                new Crop("Strawberry", "Madhu", "Guntur", "Guntur", 100, 220, "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400")
            ));
            System.out.println("Crops data inserted successfully!");
        }
    }
}