package com.project.TrainApp.controller;

import com.project.TrainApp.entity.Station;
import com.project.TrainApp.entity.Train;
import com.project.TrainApp.entity.TrainSchedule;
import com.project.TrainApp.repository.StationRepository;
import com.project.TrainApp.repository.TrainRepository;
import com.project.TrainApp.repository.TrainScheduleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/test")
public class TestController {

    @Autowired
    StationRepository stationRepository;

    @Autowired
    TrainRepository trainRepository;

    @Autowired
    TrainScheduleRepository trainScheduleRepository;



    @GetMapping
    public void test(){
        Station delhi = new Station(null,"NDLS","New Delhi");
        Station kolkata = new Station(null,"HWH","Howrah");
        Station mumbai = new Station(null,"CSTM","Mumbai");
        Station chennai = new Station(null,"MAS","Chennai");

        stationRepository.saveAll(List.of(delhi,mumbai,kolkata,chennai));

        Train rajdhani = new Train(null,"Rajdhani Express","12306",null);
        Train shatabdi = new Train(null, "Shatabdi Express", "12002", null);
        Train duronto  = new Train(null, "Duronto Express", "12213", null);
        Train garibRath = new Train(null, "Garib Rath Express", "12910", null);

        trainRepository.saveAll(List.of(rajdhani,shatabdi,duronto,garibRath));

        TrainSchedule sc1 = new TrainSchedule(null,rajdhani,delhi,mumbai,"06:00","14:00");
        TrainSchedule sc2 = new TrainSchedule(null, shatabdi, mumbai, chennai, "07:30", "18:00");
        TrainSchedule sc3 = new TrainSchedule(null, duronto, kolkata, delhi, "05:45", "16:30");
        TrainSchedule sc4 = new TrainSchedule(null, garibRath, chennai, kolkata, "09:00", "21:00");

        trainScheduleRepository.saveAll(List.of(sc1,sc2,sc3,sc4));

        System.out.println("Data Inserted in database");

    }
}
