# IoC Container Case Study (TypeDI)

## Overview
This project demonstrates Inversion of Control (IoC) and Dependency Injection using TypeDI.

## Tasks Completed

### Task 1: Basic Injection
- Injected RSSFeedSource into NewsAggregator
- Output: RSS articles

### Task 2: Swapping Dependencies
- Switched from RSSFeedSource to APISource using Container.set()
- No changes in NewsAggregator

### Task 3: Mock Testing
- Injected MockSource for testing
- No real API or RSS required

## Key Concept
The NewsAggregator depends on abstraction (NewsSource), not concrete implementations.

## How to Run
