// loadtest/test.js
import http from 'k6/http';
import { Trend } from 'k6/metrics';
import { check, sleep } from 'k6';

export const options = {
  vus: 30,            // 30 concurrent users
  duration: '1m',     // jalan 1 menit
};

const latency = new Trend('latency');

export default function () {
  const res = http.get('http://app:8080/work');

  check(res, {
    'status is 200': (r) => r.status === 200,
  });

  latency.add(res.timings.duration);
  sleep(0.1);
}
