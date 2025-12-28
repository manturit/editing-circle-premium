import React from 'react';

export interface Testimonial {
  name: string;
  result: string;
  highlight: string;
}

export interface Module {
  week: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: React.ReactNode;
}