import { NewsSource } from "./NewsSource";

export class MockSource implements NewsSource {
  async fetchArticles(): Promise<string[]> {
    return ["Mock Article 1", "Mock Article 2"];
  }
}