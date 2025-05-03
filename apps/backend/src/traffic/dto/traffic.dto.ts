import { IsString, IsNumber, IsDate } from 'class-validator';

export class TrafficDTO {
  @IsString()
  url: string;

  @IsNumber()
  visits: number;

  @IsNumber()
  uniqueVisitors: number;

  @IsNumber()
  pageViews: number;

  @IsNumber()
  averageDuration: number;

  @IsNumber()
  bounceRate: number;

  @IsDate()
  date: Date;

  constructor(
    url: string,
    visits: number,
    uniqueVisitors: number,
    pageViews: number,
    averageDuration: number,
    bounceRate: number,
    date: Date
  ) {
    this.url = url;
    this.visits = visits;
    this.uniqueVisitors = uniqueVisitors;
    this.pageViews = pageViews;
    this.averageDuration = averageDuration;
    this.bounceRate = bounceRate;
    this.date = date;
  }
}
