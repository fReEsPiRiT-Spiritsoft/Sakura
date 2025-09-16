import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Navbar } from './navbar/navbar';


@Component({
    selector: 'app-landingPage',
    standalone: true,
    imports: [CommonModule, Navbar],
    template: `
    <app-navbar></app-navbar>
    <section>
    <h1>Sakura Ramen</h1>
    <h2>Best Ramen in town</h2>
    </section>
    `,
    styleUrls:['./landingpage.scss']
})
export class landingPageComponent {

}