import { Component, Input, OnInit, Output } from '@angular/core';
import { EventEmitter } from 'stream';

@Component({
  selector: 'app-example04-two-way-data-bilding',
  templateUrl: './example04-two-way-data-bilding.component.html',
  styleUrls: ['./example04-two-way-data-bilding.component.css']
})
export class Example04TwoWayDataBildingComponent implements OnInit {

  currentCustomer = 'teste';

  constructor() { }

  ngOnInit(): void {
  }

}
