"""Regenerate local demos with pandas, numpy and scikit-learn.
Pass the dynamic-pricing-simulator extended_retail_data.csv as the first argument.
"""
import json
import sys
from pathlib import Path
import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import ExtraTreesRegressor, IsolationForest
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder

df = pd.read_csv(sys.argv[1]).fillna(0)
categories = ["product_name", "product_category"]
features = df.drop(columns="qty")
model = make_pipeline(
    ColumnTransformer([("cat", OneHotEncoder(handle_unknown="ignore"), categories)], remainder="passthrough"),
    ExtraTreesRegressor(n_estimators=50, random_state=42, n_jobs=2),
)
train, test, target, truth = train_test_split(features, df.qty, test_size=.2, random_state=42)
model.fit(train, target)
evaluation = dict(rows=len(df), heldout=len(test),
                  rmse=round(float(np.sqrt(np.mean((model.predict(test)-truth)**2))),2),
                  baseline=round(float(np.sqrt(np.mean((target.mean()-truth)**2))),2))
print(evaluation)
prices = []
for name in ["iPhone 15 Pro", "Google Pixel 8 Pro", "iPad Air"]:
    group = features[features.product_name == name]
    sample = pd.concat([group.iloc[:1]] * 50, ignore_index=True)
    sample["unit_price"] = np.linspace(group.unit_price.min(), group.unit_price.max(), 50).round(2)
    sample[["promotion","holiday","weekend","month"]] = [0,0,0,1]
    demand = model.predict(sample).round(2)
    prices.append(dict(name=name, cost=int(group.unit_price.min()*.7), points=list(zip(sample.unit_price,demand))))

# Independent miniature example, using synthetic transaction counts and amounts.
rng = np.random.default_rng(42)
samples = np.vstack([rng.lognormal([2, 5], [.5,.55], (147,2)), [[28,100],[7,900],[32,820]]]).round().astype(int)
scores = -IsolationForest(random_state=42).fit(samples).score_samples(samples)
alerts = [list(map(int,point))+[round(float(score)*100)] for point,score in zip(samples,scores)]
out = Path(__file__).resolve().parents[1] / "src/lib/demo-data.json"
out.write_text(json.dumps(dict(prices=prices, alerts=alerts, evaluation=evaluation)))

