import {Component, inject, OnInit, signal} from '@angular/core';
import {TableModule} from 'primeng/table';
import {TableDataService} from '../integration/services/table/table-data.service';
import {Button} from 'primeng/button';
import {FormsModule} from '@angular/forms';
import {Tag} from 'primeng/tag';
import {Card} from 'primeng/card';

@Component({
  selector: 'app-adaptable-table',
  imports: [
    TableModule,
    Button,
    FormsModule,
    Tag,
    Card
  ],
  templateUrl: './adaptable-table.component.html',
  styleUrl: './adaptable-table.component.css'
})

export class AdaptableTableComponent implements OnInit {
  columns: string[] = [];
  items: any[] = [];
  item: any = {};

  deletable = signal(false);

  tags: string[] = ['No tag'];

  severity: string[] = ['contrast', 'success', 'warn', 'danger']

  bgColors: string[] = ['', 'bg-green-100 text-green-800', 'bg-orange-100 text-orange-800', 'bg-red-100 text-red-800']

  private tableDataService: TableDataService = inject(TableDataService);
  title: string = "";

  ngOnInit() {
    this.columns = this.tableDataService.getColumns()
    this.items = this.tableDataService.getData();
    this.tags.push(...this.tableDataService.getTags());
    this.title = this.tableDataService.getTitle();
  }

  saveItem() {
    this.item["tag"] = 0;
    this.tableDataService.addItem(this.item);
    this.items = this.tableDataService.getData();

    this.item = {};
  }

  updateItem(idx: number) {
    this.tableDataService.updateItem(idx, this.items[idx]);
  }

  clearData() {
    this.tableDataService.clearData();
    this.items = this.tableDataService.getData();
  }

  changeTag(rowIndex: any) {
    this.items[rowIndex].tag += 1
    this.items[rowIndex].tag %= this.tags.length
    this.tableDataService.updateItem(rowIndex, this.items[rowIndex]);
  }

  deleteItem(rowIndex: any) {
    this.tableDataService.deleteItem(rowIndex);
    this.items = this.tableDataService.getData();
  }
}
