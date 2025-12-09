import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { StatisticsService } from 'src/app/services/reclamations/statistics.service';
import { ChartType } from 'chart.js';
import { ChartDataset } from 'chart.js/auto'; // Import ChartDataset


@Component({
  selector: 'app-statistics',
  templateUrl: './statistics.component.html',
  styleUrls: ['./statistics.component.css']
})
export class StatisticsComponent implements OnInit {

  totalReclamations!: number;
  totalReclamationsByTag!: Map<string, number>;
  averageResponseTime!: number;

  //byTag
  reclamationsByTagLabels: string[] = [];
  reclamationsByTagData: ChartDataset[] = [];
  chartType: ChartType = 'pie';

  //with or without response
  pieChartData: ChartDataset[] = [];
  pieChartLabels: string[] = ['With Response', 'Without Response'];
  pieChartOptions: any; // Change to 'any' type for now
  pieChartType: ChartType = 'pie'; // Set chart type to pie
  pieChartLegend = true;
  pieChartPlugins = [];

  constructor(private http: HttpClient, private statisticsService: StatisticsService) { }

  ngOnInit(): void {
    this.fetchTotalReclamations();
    console.log('Initializing StatisticsComponent');
    this.fetchTotalReclamationsByTag();
    this.fetchAverageResponseTime();
    this.fetchReclamationsByTag();
    this.fetchReclamationsWithoutResponse();
  }

  fetchTotalReclamations() {
    this.statisticsService.getTotalReclamations().subscribe(
      total => {
        this.totalReclamations = total;
      },
      error => {
        console.error('Error fetching total reclamations: ', error);
      }
    );
  }

  fetchTotalReclamationsByTag() {
    this.statisticsService.getTotalReclamationsByTag().subscribe(
      data => {
        this.totalReclamationsByTag = data;
        console.log('Total Reclamations by Tag:', this.totalReclamationsByTag);
      },
      error => {
        console.error('Error fetching total reclamations by tag: ', error);
      }
    );
  }

  fetchAverageResponseTime() {
    this.statisticsService.getAverageResponseTime().subscribe(
      time => {
        this.averageResponseTime = time;
      },
      error => {
        console.error('Error fetching average response time: ', error);
      }
    );
  }

  fetchReclamationsByTag(): void {
    this.statisticsService.getReclamationsByTag().subscribe(
      data => {
        // Extracting labels and data from the received data
        const labels: string[] = Object.keys(data);
        const reclamationsCount: number[] = Object.values(data);

        this.reclamationsByTagLabels = labels;
        this.reclamationsByTagData = [
          {
            data: reclamationsCount,
            label: 'Reclamations by Tag'
          }
        ];
      },
      error => {
        console.error('Error fetching reclamations by tag:', error);
      }
    );
  }

  
  
  fetchReclamationsWithoutResponse(): void {
    this.statisticsService.getReclamationsWithoutResponse().subscribe(
      data => {
        this.pieChartData = [
          { data: [data.WithResponse, data.WithoutResponse], label: 'Reclamations' }
        ];
      },
      error => {
        console.error('Error fetching reclamation data: ', error);
      }
    );
  }

}
