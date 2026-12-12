FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY ub ./ub
COPY main.py login.py ./
# .env va config.json ishga tushirishda beriladi, data/ — doimiy papka (sessiya va holat)
VOLUME /app/data
CMD ["python", "main.py"]
