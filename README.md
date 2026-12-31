# Petr · @PetyaAn

Independent research on prediction markets. Read the studies in [English](https://petyaan.github.io/) or [Russian](https://petyaan.github.io/ru/).

| Study | Исследование | Data |
| --- | --- | --- |
| [Queue position and Backtest PnL](https://petyaan.github.io/queue/) | [Очередь заявок и результат бэктеста](https://petyaan.github.io/ru/queue/) | [CSV](data/queue.csv) |
| [Order response time](https://petyaan.github.io/latency/) | [Время ответа на заявку](https://petyaan.github.io/ru/latency/) | [CSV](data/latency.csv) |
| [Forecasting against a price baseline](https://petyaan.github.io/forecast/) | [Оценка вероятностей по цене](https://petyaan.github.io/ru/forecast/) | [CSV](data/forecast.csv) |
| [Win rate and Paper PnL](https://petyaan.github.io/win-rate/) | [Доля побед и Paper PnL](https://petyaan.github.io/ru/win-rate/) | [CSV](data/win-rate.csv) |
| [The cost of one cent](https://petyaan.github.io/one-cent/) | [Сколько стоит один цент?](https://petyaan.github.io/ru/one-cent/) | [CSV](data/one-cent.csv) |
| [All markets, half the quotes](https://petyaan.github.io/coverage/) | [Все рынки, половина котировок](https://petyaan.github.io/ru/coverage/) | [CSV](data/coverage.csv) |
| [When was the price known?](https://petyaan.github.io/oracle-clock/) | [Когда цена стала известна?](https://petyaan.github.io/ru/oracle-clock/) | [CSV](data/oracle-clock.csv) |
| [Will the streak continue?](https://petyaan.github.io/streaks/) | [Продолжится ли серия?](https://petyaan.github.io/ru/streaks/) | [CSV](data/streaks.csv) |
| [Does the clock matter?](https://petyaan.github.io/time-slots/) | [Имеет ли значение время старта?](https://petyaan.github.io/ru/time-slots/) | [CSV](data/time-slots.csv) |
| [What the median misses](https://petyaan.github.io/feed-tails/) | [Чего не видно по медиане](https://petyaan.github.io/ru/feed-tails/) | [CSV](data/feed-tails.csv) |

Each study explains its sample, assumptions and limitations. The CSV files contain aggregate observations for the interactive charts. Backtest PnL and Paper PnL measure strategy performance without real funds.

Состав выборки, допущения и ограничения указаны в каждой статье. В CSV собраны агрегированные данные для графиков. Исторический бэктест и Paper Trading показывают результаты тестирования стратегии без участия реальных денег.

## Local preview

Open `index.html` or `ru/index.html` in a browser. The site uses plain HTML, CSS, JavaScript and SVG. Local copies of Manrope and IBM Plex Mono are included with their licenses in [fonts](fonts/).


## Data credits

Hourly coverage and arrival-time distributions are my aggregations of the following [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) datasets.

- [PolyOrderbooks](https://huggingface.co/datasets/polyorderbooks/polymarket-crypto-btc-5min-250ms-l2/tree/da05a396d41d8065dd3712ef9d6c18f1cf03e7dd) · coverage
- [PMData](https://huggingface.co/datasets/mileswangs/polymarket-btc-updown-5m-orderbook-tick-data/tree/f846bf0a142e3697b463b28f327542d315ea0d7f) · oracle-clock
