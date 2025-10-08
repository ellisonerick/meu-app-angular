import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-example01-interpolation',
  templateUrl: './example01-interpolation.component.html',
  styleUrls: ['./example01-interpolation.component.css']
})
export class Example01InterpolationComponent implements OnInit {

  currentCustomer = 'Ellison Erick';
  numero1 = 1;
  numero2 = 2;

  constructor() { }

  ngOnInit(): void {
  }

  fnTeste(): string{
    return 'Essa é uma função.'
  }

}
