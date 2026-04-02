import "reflect-metadata";
import { Container } from "typedi";
import { NewsAggregator } from "./NewsAggregator";
import { RSSFeedSource } from "./RSSFeedSource";
import { APISource } from "./APISource";
import { MockSource } from "./MockSource";

async function main() {
  // -------- Task 1: RSS --------
  console.log("---- Task 1 (RSS) ----");
  Container.set("NewsSource", new RSSFeedSource());
  let aggregator = Container.get(NewsAggregator);
  await aggregator.getLatestArticles();

  Container.reset(); // clear container state

  // -------- Task 2: API --------
  console.log("---- Task 2 (API) ----");
  Container.set("NewsSource", new APISource());
  aggregator = Container.get(NewsAggregator);
  await aggregator.getLatestArticles();

  Container.reset(); // clear again

  // -------- Task 3: Mock --------
  console.log("---- Task 3 (Mock) ----");
  Container.set("NewsSource", new MockSource());
  aggregator = Container.get(NewsAggregator);
  await aggregator.getLatestArticles();
}

main();
