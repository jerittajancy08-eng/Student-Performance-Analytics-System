import os
import joblib
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.tree import DecisionTreeRegressor
from sklearn.ensemble import RandomForestRegressor
from sklearn.neighbors import KNeighborsRegressor
from sklearn.cluster import KMeans
from sklearn.decomposition import PCA
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score, accuracy_score

def load_data(file_path: str) -> pd.DataFrame:
    """
    Loads student performance dataset from a CSV file.
    
    Args:
        file_path (str): Path to the CSV file.
        
    Returns:
        pd.DataFrame: Loaded dataset.
    """
    print(f"Loading dataset from: {file_path}")
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"Dataset not found at: {file_path}")
    try:
        df = pd.read_csv(file_path)
        print(f"Successfully loaded dataset with {df.shape[0]} rows and {df.shape[1]} columns.")
        return df
    except Exception as e:
        print(f"Error loading dataset: {e}")
        raise

def preprocess_data(df: pd.DataFrame):
    """
    Cleans, encodes, splits, and scales the dataset.
    
    Args:
        df (pd.DataFrame): Raw dataframe.
        
    Returns:
        tuple: (X_train, X_test, y_train, y_test, scaler, encoders)
    """
    print("\nPreprocessing data...")
    # Work on a copy of the dataframe to avoid mutating the original
    df = df.copy()
    
    # Target column
    target_col = 'Exam_Score'
    if target_col not in df.columns:
        raise ValueError(f"Target column '{target_col}' not found in dataset.")
    
    # Separate features and target
    X = df.drop(columns=[target_col])
    y = df[target_col]
    
    # Identify numerical and categorical columns in features
    numerical_cols = X.select_dtypes(include=[np.number]).columns.tolist()
    categorical_cols = X.select_dtypes(exclude=[np.number]).columns.tolist()
    
    print(f"Numerical features: {numerical_cols}")
    print(f"Categorical features: {categorical_cols}")
    
    # 2. Handle missing values:
    # Numerical columns -> Median
    # Categorical columns -> Mode
    print("Handling missing values (Numerical -> Median, Categorical -> Mode)...")
    for col in numerical_cols:
        median_val = X[col].median()
        if pd.isna(median_val):
            median_val = 0
        X[col] = X[col].fillna(median_val)
        
    for col in categorical_cols:
        mode_series = X[col].mode()
        mode_val = mode_series[0] if not mode_series.empty else "Unknown"
        X[col] = X[col].fillna(mode_val)
        
    # 3. Encode categorical columns using LabelEncoder
    print("Encoding categorical columns using LabelEncoder...")
    encoders = {}
    for col in categorical_cols:
        le = LabelEncoder()
        # Convert column to string to ensure safe encoding
        X[col] = X[col].astype(str)
        X[col] = le.fit_transform(X[col])
        encoders[col] = le
        
    # 7. Train-test split (80/20)
    print("Splitting dataset into train and test sets (80/20)...")
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # Avoid SettingWithCopyWarning
    X_train = X_train.copy()
    X_test = X_test.copy()
    
    # 8. Scale numerical features using StandardScaler
    print("Scaling numerical features using StandardScaler...")
    scaler = StandardScaler()
    
    if len(numerical_cols) > 0:
        X_train[numerical_cols] = scaler.fit_transform(X_train[numerical_cols])
        X_test[numerical_cols] = scaler.transform(X_test[numerical_cols])
        
    print("Data preprocessing completed successfully.")
    return X_train, X_test, y_train, y_test, scaler, encoders

def train_models(X_train: pd.DataFrame, y_train: pd.Series, y_train_class: pd.Series) -> dict:
    """
    Trains all regression, classification, clustering models, and performs PCA.
    
    Args:
        X_train (pd.DataFrame): Preprocessed training features.
        y_train (pd.Series): Regression target (Exam_Score).
        y_train_class (pd.Series): Classification target (Pass/Fail).
        
    Returns:
        dict: A dictionary containing all trained models and fitted transformers.
    """
    print("\nTraining models...")
    
    # Regression Models
    print("Training Regression Models:")
    print("  - Fitting Linear Regression...")
    lr = LinearRegression()
    lr.fit(X_train, y_train)
    
    print("  - Fitting Decision Tree Regressor...")
    dt = DecisionTreeRegressor(random_state=42)
    dt.fit(X_train, y_train)
    
    print("  - Fitting Random Forest Regressor...")
    rf = RandomForestRegressor(n_estimators=100, random_state=42)
    rf.fit(X_train, y_train)
    
    print("  - Fitting K Nearest Neighbors Regressor...")
    knn = KNeighborsRegressor(n_neighbors=5)
    knn.fit(X_train, y_train)
    
    # Classification Model
    print("Training Classification Model:")
    print("  - Fitting Logistic Regression...")
    logistic = LogisticRegression(max_iter=1000, random_state=42)
    logistic.fit(X_train, y_train_class)
    
    # Clustering Model (K-Means with 3 clusters)
    print("Training Clustering Model:")
    print("  - Fitting K-Means (3 clusters)...")
    kmeans = KMeans(n_clusters=3, random_state=42, n_init=10)
    kmeans.fit(X_train)
    
    # Dimensionality Reduction (PCA with 2 components)
    print("Performing Dimensionality Reduction:")
    print("  - Fitting PCA (2 components)...")
    pca = PCA(n_components=2, random_state=42)
    pca.fit(X_train)
    
    models = {
        'regression': {
            'Linear Regression': lr,
            'Decision Tree': dt,
            'Random Forest': rf,
            'KNN': knn
        },
        'classification': {
            'Logistic Regression': logistic
        },
        'clustering': {
            'K-Means': kmeans
        },
        'reduction': {
            'PCA': pca
        }
    }
    
    print("All models trained successfully.")
    return models

def evaluate_models(models: dict, X_test: pd.DataFrame, y_test: pd.Series, y_test_class: pd.Series, X_train: pd.DataFrame) -> dict:
    """
    Evaluates trained models and prints performance metrics.
    
    Args:
        models (dict): Dictionary of trained models.
        X_test (pd.DataFrame): Preprocessed testing features.
        y_test (pd.Series): Regression testing target.
        y_test_class (pd.Series): Classification testing target.
        X_train (pd.DataFrame): Preprocessed training features (for clustering/PCA evaluation).
        
    Returns:
        dict: Summary of evaluation metrics.
    """
    print("\nEvaluating models...")
    
    results = {
        'regression': {},
        'classification': {},
        'clustering': {},
        'reduction': {}
    }
    
    # 1. Evaluate Regression
    for name, model in models['regression'].items():
        preds = model.predict(X_test)
        mae = mean_absolute_error(y_test, preds)
        mse = mean_squared_error(y_test, preds)
        rmse = np.sqrt(mse)
        r2 = r2_score(y_test, preds)
        
        results['regression'][name] = {
            'MAE': mae,
            'RMSE': rmse,
            'R2': r2
        }
        
    # 2. Evaluate Classification
    logistic = models['classification']['Logistic Regression']
    class_preds = logistic.predict(X_test)
    accuracy = accuracy_score(y_test_class, class_preds)
    results['classification']['Logistic Regression'] = {
        'Accuracy': accuracy
    }
    
    # 3. Evaluate Clustering (distribution of clusters on training set)
    kmeans = models['clustering']['K-Means']
    train_clusters = kmeans.predict(X_train)
    unique, counts = np.unique(train_clusters, return_counts=True)
    cluster_dist = dict(zip(unique, counts))
    results['clustering']['K-Means'] = {
        'distribution': cluster_dist
    }
    
    print("\nClustering Summary:")
    print("K-Means Cluster Distribution (Training Set):")
    for cluster_id, count in cluster_dist.items():
        print(f"  Cluster {cluster_id}: {count} samples")
        
    # 4. Evaluate Dimensionality Reduction
    pca = models['reduction']['PCA']
    explained_variance = pca.explained_variance_ratio_
    results['reduction']['PCA'] = {
        'explained_variance_ratio': explained_variance.tolist()
    }
    
    print("\nDimensionality Reduction Summary:")
    print("PCA Explained Variance Ratio (2 Components):")
    print(f"  Component 1: {explained_variance[0]:.4f}")
    print(f"  Component 2: {explained_variance[1]:.4f}")
    print(f"  Total Explained Variance: {sum(explained_variance):.4f}")
    
    print("\nEvaluation completed.")
    return results

def save_models(best_model, scaler, encoders, save_dir: str,
                results: dict = None, best_model_name: str = None,
                classification_threshold: int = 40):
    """
    Saves the best regression model, scaler, encoders, and model metrics to disk.

    Args:
        best_model: Trained regression model.
        scaler: Fitted StandardScaler object.
        encoders (dict): Dictionary of fitted LabelEncoder objects.
        save_dir (str): Directory where models will be saved.
        results (dict): Evaluation metrics dictionary from evaluate_models().
        best_model_name (str): Name of the best selected regression model.
        classification_threshold (int): Threshold used for pass/fail classification.
    """
    print(f"\nSaving files to directory: {save_dir}")
    if not os.path.exists(save_dir):
        os.makedirs(save_dir)
        print(f"Created directory: {save_dir}")

    model_path   = os.path.join(save_dir, 'model.pkl')
    scaler_path  = os.path.join(save_dir, 'scaler.pkl')
    encoder_path = os.path.join(save_dir, 'encoder.pkl')
    metrics_path = os.path.join(save_dir, 'model_metrics.pkl')

    try:
        joblib.dump(best_model, model_path)
        print(f"Saved best regression model to: {model_path}")

        joblib.dump(scaler, scaler_path)
        print(f"Saved scaler to: {scaler_path}")

        joblib.dump(encoders, encoder_path)
        print(f"Saved encoders to: {encoder_path}")

        # Build serialisable metrics payload for the /api/models endpoint
        if results is not None and best_model_name is not None:
            metrics_payload = {
                'best_model_name': best_model_name,
                'classification_threshold': classification_threshold,
                'regression': {},
                'classification': {},
            }

            for name, m in results['regression'].items():
                metrics_payload['regression'][name] = {
                    'r2':   round(float(m['R2']),  4),
                    'mae':  round(float(m['MAE']), 4),
                    'rmse': round(float(m['RMSE']), 4),
                    'is_best': (name == best_model_name),
                }

            for name, m in results['classification'].items():
                metrics_payload['classification'][name] = {
                    'accuracy': round(float(m['Accuracy']), 4),
                    'threshold': classification_threshold,
                }

            joblib.dump(metrics_payload, metrics_path)
            print(f"Saved model metrics to: {metrics_path}")

        print("All models and preprocessing objects saved successfully.")
    except Exception as e:
        print(f"Error saving models: {e}")
        raise

def main():
    try:
        # Define relative paths based on script location
        base_dir = os.path.dirname(os.path.abspath(__file__))
        dataset_path = os.path.join(base_dir, '..', 'dataset', 'StudentPerformanceFactors.csv')
        save_dir = os.path.join(base_dir, 'models')
        
        # 1. Load data
        df = load_data(dataset_path)
        
        # 2. Preprocess data
        X_train, X_test, y_train, y_test, scaler, encoders = preprocess_data(df)
        
        # 3. Create Pass/Fail target for classification (Pass if Exam_Score >= 40)
        y_train_class = (y_train >= 40).astype(int)
        y_test_class = (y_test >= 40).astype(int)
        
        # Verify classification target classes
        classification_threshold = 40
        unique_classes = np.unique(y_train_class)
        if len(unique_classes) < 2:
            print("\n=======================================================")
            print("WARNING: Default classification threshold (Exam_Score >= 40)")
            print("results in a single class (all students pass).")
            print("To allow Logistic Regression training and evaluation,")
            print("the threshold will be dynamically adjusted to 60.")
            print("=======================================================")
            classification_threshold = 60
            y_train_class = (y_train >= 60).astype(int)
            y_test_class = (y_test >= 60).astype(int)
            
        # 4. Train all models
        models = train_models(X_train, y_train, y_train_class)
        
        # 5. Evaluate all models
        results = evaluate_models(models, X_test, y_test, y_test_class, X_train)
        
        # 6. Model selection: select model with the highest R² score
        best_r2 = -float('inf')
        best_model_name = None
        best_model = None
        
        for name, metrics in results['regression'].items():
            if metrics['R2'] > best_r2:
                best_r2 = metrics['R2']
                best_model_name = name
                best_model = models['regression'][name]
                
        # 7. Save best regression model, scaler, encoders, and evaluation metrics
        save_models(
            best_model, scaler, encoders, save_dir,
            results=results,
            best_model_name=best_model_name,
            classification_threshold=classification_threshold,
        )
        
        # 8. Print final MODEL TRAINING SUMMARY
        print("\n==========================")
        print("MODEL TRAINING SUMMARY")
        print("==========================")
        
        for name, metrics in results['regression'].items():
            print(f"\n{name}")
            print(f"MAE: {metrics['MAE']:.4f}")
            print(f"RMSE: {metrics['RMSE']:.4f}")
            print(f"R²: {metrics['R2']:.4f}")
            
        print(f"\nLogistic Regression Accuracy (Threshold >= {classification_threshold})")
        print(f"{results['classification']['Logistic Regression']['Accuracy']:.4f}")
        
        print(f"\nBest Model")
        print(f"{best_model_name}")
        
        print("\nModels Saved Successfully")
        print("==========================\n")
        
    except Exception as e:
        print(f"\n[CRITICAL ERROR] Execution failed: {e}")
        import traceback
        traceback.print_exc()

if __name__ == '__main__':
    main()
