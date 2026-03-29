package com.project.TrainApp.service;

import com.project.TrainApp.entity.Train;
import com.project.TrainApp.repository.TrainRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;

@Service
public class TrainService {

    private TrainRepository trainRepository;


    public TrainService(TrainRepository trainRepository){
        this.trainRepository = trainRepository;
    }


    public List<Train> getAllTrains() {
        return trainRepository.findAll();
    }


    public Train addTrain(Train train) {
        return trainRepository.save(train);
    }
}
