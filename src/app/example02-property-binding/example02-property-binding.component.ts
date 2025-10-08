import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-example02-property-binding',
  templateUrl: './example02-property-binding.component.html',
  styleUrls: ['./example02-property-binding.component.css']
})
export class Example02PropertyBindingComponent implements OnInit {

  currentCustomer = 'Ellison Erick';
  numero1 = 5;
  numero2 = 10;
  total = this.numero1 + this.numero2

  constructor() { }

  ngOnInit(): void {
    setTimeout(() => {
      this.currentCustomer = 'Dudu'
    }, 3000)
  }

}
