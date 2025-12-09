import { User } from './user.model';

export class Rendezvous {
  idRendezvous: number;
  title: string;
  description: string;
  location: string;
  startDate: Date;
  startTime: string;
  endDate: Date;
  endTime: string;
  participants: string[];
  organizer: string;
  status: string;
  reminder: string;
  createdAt: Date;
  updatedAt: Date;
  user: User;

  constructor(
    idRendezvous: number,
    title: string,
    description: string,
    location: string,
    startDate: Date,
    startTime: string,
    endDate: Date,
    endTime: string,
    participants: string[],
    organizer: string,
    status: string,
    reminder: string,
    createdAt: Date,
    updatedAt: Date,
    user: User
  ) {
    this.idRendezvous = idRendezvous;
    this.title = title;
    this.description = description;
    this.location = location;
    this.startDate = startDate;
    this.startTime = startTime;
    this.endDate = endDate;
    this.endTime = endTime;
    this.participants = participants;
    this.organizer = organizer;
    this.status = status;
    this.reminder = reminder;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.user = user;
  }
}
