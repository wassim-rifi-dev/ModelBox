import { Component } from '@angular/core';
import { ModelCard } from '../components/model-card/model-card';

@Component({
  imports: [ModelCard],
  selector: 'app-catalogue',
  styleUrl: './catalogue.css',
  templateUrl: './catalogue.html',
})
export class Catalogue {
  models = [
    {
      name: 'GPT-4o',
      provider: 'OpenAI',
      description: 'A powerful multimodal model.'
    },
    {
      name: 'Claude 3.5 Sonnet',
      provider: 'Anthropic',
      description: 'A model focused on reasoning and coding.'
    }
  ];
}
