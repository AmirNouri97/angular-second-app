import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvestmentInput } from '../investment-input.model';

@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css'
})
export class UserInputComponent {

  // @Input({required:true}) initialInvestment!:string;
  // @Input({required:true}) annualInvestment!:string;
  // @Input({required:true}) expectedReturn!:string;
  // @Input({required:true}) duration!:string;

  // @Output() calculate = new EventEmitter<{initialInvestment:number,duration:number,expectedReturn:number,annualInvestment:number}>()
  @Output() calculate = new EventEmitter<InvestmentInput>()
  enteredInitialInvestment = "0"
  enteredAnnualInvestment = "0"
  enteredExpectedReturn = "5"
  enteredDuration = "10"

  onSubmit(){
    console.log('submitted!');
    console.log(this.enteredInitialInvestment,this.enteredAnnualInvestment,this.enteredExpectedReturn,this.enteredDuration);
    this.calculate.emit({initialInvestment:+this.enteredInitialInvestment,duration:+this.enteredDuration,expectedReturn:+this.enteredExpectedReturn,annualInvestment:+this.enteredAnnualInvestment})
  }

}
