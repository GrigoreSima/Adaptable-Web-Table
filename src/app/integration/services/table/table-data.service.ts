import {Injectable} from '@angular/core';
import * as configFile from "../../../../../public/data/config.json";

@Injectable({
  providedIn: 'root'
})
export class TableDataService {

  data: any = {};

  columns: string[] = [];
  tags: string[] = [];

  constructor() {
    this.columns = configFile.columns;
    this.tags = configFile.tags;

    this.columns.push("tag")

    this.data = this.getDataFromStorage();

    if (this.data == null) {
      this.data = {};
    }

    for (let col in this.columns) {
      if (!(this.columns[col] in this.data)) {
        this.data[this.columns[col]] = [];
      }
    }

    this.saveData();
  }

  getColumns(): string[] {
    return this.columns;
  }

  getTags(): string[] {
    return this.tags;
  }

  private saveData(): void {
    localStorage.setItem('data', JSON.stringify(this.data));
  }

  private getDataFromStorage(): any {
    return JSON.parse(localStorage.getItem('data') ?? '{}');
  }

  getData(): any {
    this.getDataFromStorage();

    if (!this.data.hasOwnProperty(this.columns[0])) return [];

    let data: any[] = [];

    let entries = this.data[this.columns[0]].length;
    for (let idx = 0; idx < entries; idx++) {
      let entry: any = {};
      for (let col in this.columns) {
        let column = this.columns[col];
        entry[column] = this.data[column][idx];
      }
      data.push(entry);
    }

    return data;
  }

  addItem(item: any) {
    for (let field in item) {
      this.data[field].push(item[field]);
    }

    this.saveData();
  }

  updateItem(idx: number, item: any) {
    for (let field in item) {
      this.data[field][idx] = item[field]
    }

    this.saveData();
  }

  clearData() {
    this.data = {};
    for (let col in this.columns) {
      if (!(this.columns[col] in this.data)) {
        this.data[this.columns[col]] = [];
      }
    }
    localStorage.removeItem('data');
  }

  deleteItem(rowIndex: any) {
    for (let field in this.columns) {
      this.data[this.columns[field]].splice(rowIndex, 1);
    }

    this.saveData();
  }

  getTitle(): string {
    return configFile.title;
  }
}
