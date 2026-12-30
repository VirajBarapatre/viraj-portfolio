# Pricing model evaluation

The current portfolio example fits scikit-learn ExtraTreesRegressor with 50 estimators and random seed 42. Its independent variable set includes product, category, price, competitor prices, promotions and calendar indicators. The target is quantity sold. Product and category are one-hot encoded using the training subset.

## Reproduce the comparison

Use [extended_retail_data.csv](https://github.com/VirajBarapatre/dynamic-pricing-simulator/blob/HEAD/extended_retail_data.csv) from the simulator repository. The evaluated file has SHA-256 digest 398f0f831dd51249cbacb1d51bafe88ef22538dd231f074bc71799145f955ca7.

```sh
python -m pip install numpy==2.4.6 pandas==3.1.2 scikit-learn==1.9.1
python scripts/demo_data.py extended_retail_data.csv
```

The script regenerates src/lib/demo-data.json including the separate illustrative AML sample. It uses a random 80/20 split with seed 42 on 11,520 synthetic rows. The 2,304 held-out rows give the following root mean squared errors in units of demand.

| Predictor | RMSE |
| --- | ---: |
| Training mean | 746.64 |
| Extra Trees | 96.04 |

This comparison measures interpolation within synthetic data. It does not measure future accuracy, customer behavior or realized profit. The simulator evaluates 50 prices across the observed range for each product with fixed competitor prices and an assumed cost. Price selection is separate from the demand benchmark.

The [README patch](pricing-readme.patch) corrects the model name, clone URL and CSV location in the separate simulator project. The earlier résumé quoted 13.36 RMSE without a reproducible evaluation. The figures above describe this portfolio reproduction.
