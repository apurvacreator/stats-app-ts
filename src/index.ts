//import { WinsAnalysis } from './analyzers/WinsAnalysis';
// import { CsvFileReader } from './CsvFileReader';
// import { ConsoleReport } from './reportTargets/ConsoleReport';
//import { HtmlReport } from './reportTargets/HtmlReport';
import { MatchReader } from './MatchReader';
import { Summary } from './Summary';

// const csvFileReader = new CsvFileReader('football.csv');
// const matchReader = new MatchReader(csvFileReader);
// const summary = new Summary(
//   new WinsAnalysis('Man United'),
//   new HtmlReport('Man United-wins')
// );
// summary.buildAndPrintReport(matchReader.matches);

const matchReader = MatchReader.fromCsv('football.csv');
matchReader.load();

const summary =
  Summary.winAnalysisWithHtmlReport('Bournemouth');

summary.buildAndPrintReport(matchReader.matches);
