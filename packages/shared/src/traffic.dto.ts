export class TrafficDTO {
  url: string;
  visits: number;
  uniqueVisitors: number;
  pageViews: number;
  averageDuration: number;
  bounceRate: number;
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
