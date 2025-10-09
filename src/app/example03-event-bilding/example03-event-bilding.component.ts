import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-example03-event-bilding',
  templateUrl: './example03-event-bilding.component.html',
  styleUrls: ['./example03-event-bilding.component.css']
})
export class Example03EventBildingComponent implements OnInit {

  texto = '';
  mensagem = '';

  constructor() { }

  ngOnInit(): void {
  }

  button1(){
    console.log('button1')
  }

  button2(){
    console.log('button2')
  }

  button3(){
    console.log('button3')
  }

  keyupEvent(event: any){
    //console.log('event =>', event.srcElement.value)
    this.texto = event.srcElement.value
  }

  mostrarMensagem(){
    this.mensagem = 'Você clicou no botão!'
  }

}
