import type { ScenarioData, LogEntry, LogLevel } from '../types';

const generateLogs = (scenario: string, count: number = 100): LogEntry[] => {
  const logs: LogEntry[] = [];
  const services = ['api-gateway', 'auth-service', 'payment-service', 'order-service', 'user-service', 'redis', 'postgres', 'kubernetes'];
  const levels: LogLevel[] = ['INFO', 'DEBUG', 'WARN', 'ERROR', 'CRITICAL'];
  
  for (let i = 0; i < count; i++) {
    const timestamp = new Date(Date.now() - i * 60000).toISOString();
    const level = scenario === 'healthy' ? levels[Math.floor(Math.random() * 3)] : levels[Math.floor(Math.random() * 5)];
    const service = services[Math.floor(Math.random() * services.length)];
    
    let message = '';
    
    if (scenario === 'healthy') {
      const healthyMessages = [
        'Health check passed',
        'Request processed successfully',
        'Cache hit',
        'Database query completed',
        'API response time: 45ms',
        'Connection pool active',
        'Metrics collected',
        'Scheduled task completed',
      ];
      message = healthyMessages[Math.floor(Math.random() * healthyMessages.length)];
    } else if (scenario === 'database-failure') {
      const dbMessages = [
        'Connection to Redis timed out',
        'Database connection refused',
        'Query execution failed: connection lost',
        'Redis unreachable after 3 retries',
        'Connection pool exhausted',
        'Slow query detected: 5000ms',
        'Database deadlock detected',
        'Redis memory usage at 95%',
      ];
      message = dbMessages[Math.floor(Math.random() * dbMessages.length)];
    } else if (scenario === 'auth-attack') {
      const authMessages = [
        'Failed login attempt: invalid credentials',
        'Rate limit exceeded for IP 192.168.1.100',
        'Suspicious activity detected: multiple failed logins',
        'Brute force attack detected from 10.0.0.50',
        'Token validation failed',
        'Unusual login pattern detected',
        'Account locked due to suspicious activity',
        'CAPTCHA verification failed',
      ];
      message = authMessages[Math.floor(Math.random() * authMessages.length)];
    } else if (scenario === 'kubernetes-crash') {
      const k8sMessages = [
        'Pod crash-loop-back-off: payment-service-7d8f9',
        'Container failed health check',
        'Pod evicted due to memory pressure',
        'Deployment rollout failed',
        'Image pull error: registry timeout',
        'Pod stuck in terminating state',
        'Liveness probe failed',
        'Readiness probe timeout',
      ];
      message = k8sMessages[Math.floor(Math.random() * k8sMessages.length)];
    } else if (scenario === 'network-timeout') {
      const networkMessages = [
        'Upstream connection timeout',
        'DNS resolution failed',
        'TLS handshake timeout',
        'Connection refused by upstream',
        'Network latency spike: 2000ms',
        'Socket hang up',
        'Connection reset by peer',
        'Gateway timeout error',
      ];
      message = networkMessages[Math.floor(Math.random() * networkMessages.length)];
    } else if (scenario === 'memory-leak') {
      const memoryMessages = [
        'Memory usage at 85%',
        'GC pause duration: 500ms',
        'Heap memory exhausted',
        'Out of memory error',
        'Memory leak detected in worker thread',
        'Buffer allocation failed',
        'Memory threshold exceeded',
        'Process killed by OOM killer',
      ];
      message = memoryMessages[Math.floor(Math.random() * memoryMessages.length)];
    } else if (scenario === 'api-rate-limit') {
      const rateLimitMessages = [
        'Rate limit exceeded: 1000 req/min',
        '429 Too Many Requests',
        'Throttling activated for API key',
        'Quota exceeded for tenant',
        'Backpressure applied',
        'Request queue full',
        'Circuit breaker opened',
        'Degraded service mode activated',
      ];
      message = rateLimitMessages[Math.floor(Math.random() * rateLimitMessages.length)];
    }
    
    logs.push({
      id: `log-${i}`,
      timestamp,
      level,
      service,
      message,
      pod: `${service}-${Math.floor(Math.random() * 10)}`,
      namespace: 'production',
    });
  }
  
  return logs;
};

export const scenarios: Record<string, ScenarioData> = {
  healthy: {
    summary: {
      totalLogs: 784,
      noiseFiltered: 632,
      actionable: 152,
      criticalIncidents: 0,
    },
    incidentSummary: {
      title: 'System Operating Normally',
      severity: 'healthy',
      confidence: 99,
      rootCause: 'N/A - System healthy',
      affectedServices: [],
      duration: 'N/A',
      recommendations: ['Continue monitoring', 'Review metrics periodically'],
    },
    logs: generateLogs('healthy', 100),
    clusters: [],
    historicalIncidents: [],
    chartData: {
      logsOverTime: [
        { time: '10:00', count: 120 },
        { time: '10:15', count: 135 },
        { time: '10:30', count: 128 },
        { time: '10:45', count: 142 },
        { time: '11:00', count: 130 },
        { time: '11:15', count: 129 },
      ],
      severityDistribution: [
        { name: 'INFO', value: 65, color: '#6B7280' },
        { name: 'DEBUG', value: 25, color: '#3B82F6' },
        { name: 'WARN', value: 10, color: '#F59E0B' },
      ],
      errorTypes: [],
    },
    timeline: [
      { time: '10:31', level: 'INFO', message: 'Health check passed' },
      { time: '10:32', level: 'INFO', message: 'Request processed successfully' },
      { time: '10:33', level: 'DEBUG', message: 'Cache hit' },
      { time: '10:34', level: 'INFO', message: 'Database query completed' },
      { time: '10:35', level: 'INFO', message: 'API response time: 45ms' },
    ],
    commands: [],
    aiReport: {
      summary: 'All systems are operating within normal parameters. No anomalies detected.',
      impact: 'No impact on services. All metrics are within expected ranges.',
      likelyCause: 'Normal system operation.',
      suggestedFixes: ['No fixes required'],
      nextSteps: ['Continue monitoring', 'Review scheduled maintenance'],
    },
  },
  'database-failure': {
    summary: {
      totalLogs: 1243,
      noiseFiltered: 892,
      actionable: 351,
      criticalIncidents: 4,
    },
    incidentSummary: {
      title: 'Database Connectivity Failure',
      severity: 'critical',
      confidence: 97,
      rootCause: 'Redis unavailable - connection timeout',
      affectedServices: ['Authentication', 'Payments', 'Orders', 'User Sessions'],
      duration: '6 minutes',
      recommendations: [
        'Restart Redis Deployment',
        'Inspect memory usage',
        'Check network connectivity',
        'Verify Redis configuration',
      ],
    },
    logs: generateLogs('database-failure', 100),
    clusters: [
      {
        id: 1,
        title: 'Redis Connection Failures',
        occurrences: 143,
        affectedServices: ['Authentication', 'Payments', 'Orders'],
        severity: 'critical',
        duration: '6 minutes',
      },
      {
        id: 2,
        title: 'Postgres Query Timeouts',
        occurrences: 67,
        affectedServices: ['User Service', 'Order Service'],
        severity: 'warning',
        duration: '4 minutes',
      },
    ],
    historicalIncidents: [
      {
        similarity: 92,
        title: 'Redis Memory Exhaustion',
        rootCause: 'Memory limit exceeded',
        resolution: 'Increased Redis memory allocation to 4GB',
        status: 'resolved',
      },
      {
        similarity: 78,
        title: 'Network Partition',
        rootCause: 'AWS network issue',
        resolution: 'Waited for AWS resolution, implemented retry logic',
        status: 'resolved',
      },
      {
        similarity: 65,
        title: 'Redis Configuration Error',
        rootCause: 'Incorrect maxmemory-policy',
        resolution: 'Updated Redis configuration and restarted',
        status: 'resolved',
      },
    ],
    chartData: {
      logsOverTime: [
        { time: '10:00', count: 120 },
        { time: '10:15', count: 180 },
        { time: '10:30', count: 320 },
        { time: '10:45', count: 450 },
        { time: '11:00', count: 380 },
        { time: '11:15', count: 293 },
      ],
      severityDistribution: [
        { name: 'ERROR', value: 45, color: '#EF4444' },
        { name: 'CRITICAL', value: 25, color: '#8B5CF6' },
        { name: 'WARN', value: 20, color: '#F59E0B' },
        { name: 'INFO', value: 10, color: '#6B7280' },
      ],
      errorTypes: [
        { name: 'Connection Timeout', count: 143 },
        { name: 'Query Failed', count: 67 },
        { name: 'Pool Exhausted', count: 45 },
      ],
    },
    timeline: [
      { time: '10:31', level: 'INFO', message: 'Health check passed' },
      { time: '10:32', level: 'WARN', message: 'Redis response time increased' },
      { time: '10:33', level: 'ERROR', message: 'Connection to Redis timed out' },
      { time: '10:34', level: 'ERROR', message: 'Database connection refused' },
      { time: '10:35', level: 'CRITICAL', message: 'Redis unreachable after 3 retries' },
    ],
    commands: [
      'kubectl get pods -n production',
      'kubectl logs redis-deployment-xxx -n production',
      'kubectl rollout restart deployment redis -n production',
      'kubectl top pod redis-deployment-xxx -n production',
    ],
    aiReport: {
      summary: 'Critical database connectivity failure affecting multiple services. Redis primary instance is unresponsive, causing cascading failures across authentication, payments, and order processing systems.',
      impact: 'High impact - User authentication failing, payment processing halted, order creation blocked. Estimated $12,000 revenue impact per hour of downtime.',
      likelyCause: 'Redis instance memory exhaustion or network connectivity issue. Connection pool exhaustion suggests the issue is persistent and not transient.',
      suggestedFixes: [
        'Immediately restart Redis deployment to clear any stuck connections',
        'Check Redis memory usage and increase allocation if needed',
        'Verify network connectivity between services and Redis',
        'Review Redis slowlog for problematic queries',
      ],
      nextSteps: [
        'Implement Redis connection pooling with proper timeout handling',
        'Add Redis health checks with automatic failover',
        'Set up alerts for Redis memory usage > 80%',
        'Consider implementing Redis cluster for high availability',
      ],
    },
  },
  'auth-attack': {
    summary: {
      totalLogs: 2156,
      noiseFiltered: 1456,
      actionable: 700,
      criticalIncidents: 3,
    },
    incidentSummary: {
      title: 'Authentication Attack Detected',
      severity: 'critical',
      confidence: 94,
      rootCause: 'Brute force attack from multiple IP addresses',
      affectedServices: ['Authentication', 'User Service', 'API Gateway'],
      duration: '12 minutes',
      recommendations: [
        'Block offending IP addresses',
        'Enable CAPTCHA',
        'Increase rate limiting',
        'Review access logs',
      ],
    },
    logs: generateLogs('auth-attack', 100),
    clusters: [
      {
        id: 1,
        title: 'Brute Force Login Attempts',
        occurrences: 892,
        affectedServices: ['Authentication', 'API Gateway'],
        severity: 'critical',
        duration: '12 minutes',
      },
      {
        id: 2,
        title: 'Rate Limit Violations',
        occurrences: 456,
        affectedServices: ['API Gateway', 'User Service'],
        severity: 'warning',
        duration: '10 minutes',
      },
    ],
    historicalIncidents: [
      {
        similarity: 88,
        title: 'Credential Stuffing Attack',
        rootCause: 'Compromised user credentials used',
        resolution: 'Blocked source IPs, enforced password reset',
        status: 'resolved',
      },
      {
        similarity: 72,
        title: 'DDOS Attack on Auth Endpoint',
        rootCause: 'Botnet traffic',
        resolution: 'Implemented Cloudflare protection',
        status: 'resolved',
      },
      {
        similarity: 58,
        title: 'Session Hijacking Attempt',
        rootCause: 'Session token theft',
        resolution: 'Invalidated all sessions, implemented MFA',
        status: 'resolved',
      },
    ],
    chartData: {
      logsOverTime: [
        { time: '10:00', count: 150 },
        { time: '10:15', count: 280 },
        { time: '10:30', count: 520 },
        { time: '10:45', count: 890 },
        { time: '11:00', count: 756 },
        { time: '11:15', count: 560 },
      ],
      severityDistribution: [
        { name: 'ERROR', value: 40, color: '#EF4444' },
        { name: 'CRITICAL', value: 20, color: '#8B5CF6' },
        { name: 'WARN', value: 30, color: '#F59E0B' },
        { name: 'INFO', value: 10, color: '#6B7280' },
      ],
      errorTypes: [
        { name: 'Failed Login', count: 892 },
        { name: 'Rate Limit', count: 456 },
        { name: 'Invalid Token', count: 234 },
      ],
    },
    timeline: [
      { time: '10:31', level: 'INFO', message: 'Normal login activity' },
      { time: '10:32', level: 'WARN', message: 'Increased failed login attempts' },
      { time: '10:33', level: 'ERROR', message: 'Rate limit exceeded for IP 192.168.1.100' },
      { time: '10:34', level: 'CRITICAL', message: 'Brute force attack detected from 10.0.0.50' },
      { time: '10:35', level: 'CRITICAL', message: 'Multiple IPs attacking auth endpoint' },
    ],
    commands: [
      'kubectl logs auth-service-xxx -n production --tail=1000',
      'kubectl get ingress -n production',
      'kubectl annotate ingress auth-ingress nginx.ingress.kubernetes.io/whitelist-source-range="10.0.0.0/8"',
      'kubectl get configmap rate-limiter -n production -o yaml',
    ],
    aiReport: {
      summary: 'Active brute force authentication attack detected from multiple IP addresses. Attack pattern suggests coordinated credential stuffing attempt using automated tools.',
      impact: 'High impact - Authentication service degraded, legitimate users may experience login failures. Potential account compromise if attack succeeds.',
      likelyCause: 'Attackers are using credential stuffing techniques with leaked username/password combinations. Multiple source IPs indicate botnet or distributed attack.',
      suggestedFixes: [
        'Immediately block all offending IP addresses at the firewall level',
        'Enable CAPTCHA for all login attempts',
        'Increase rate limiting to 5 attempts per minute per IP',
        'Implement progressive delays for failed attempts',
      ],
      nextSteps: [
        'Set up WAF rules to block common attack patterns',
        'Implement IP reputation scoring',
        'Require MFA for all login attempts',
        'Review and rotate any potentially compromised credentials',
      ],
    },
  },
  'kubernetes-crash': {
    summary: {
      totalLogs: 1567,
      noiseFiltered: 1098,
      actionable: 469,
      criticalIncidents: 5,
    },
    incidentSummary: {
      title: 'Kubernetes CrashLoopBackOff',
      severity: 'critical',
      confidence: 95,
      rootCause: 'Container health check failures due to resource exhaustion',
      affectedServices: ['Payment Service', 'Order Service', 'User Service'],
      duration: '8 minutes',
      recommendations: [
        'Check pod resource limits',
        'Review application logs',
        'Increase memory allocation',
        'Investigate health check configuration',
      ],
    },
    logs: generateLogs('kubernetes-crash', 100),
    clusters: [
      {
        id: 1,
        title: 'Payment Service CrashLoop',
        occurrences: 234,
        affectedServices: ['Payment Service'],
        severity: 'critical',
        duration: '8 minutes',
      },
      {
        id: 2,
        title: 'Order Service Restarts',
        occurrences: 156,
        affectedServices: ['Order Service'],
        severity: 'warning',
        duration: '6 minutes',
      },
    ],
    historicalIncidents: [
      {
        similarity: 85,
        title: 'Memory Limit Exceeded',
        rootCause: 'Container memory limit too low',
        resolution: 'Increased memory limits and added horizontal pod autoscaler',
        status: 'resolved',
      },
      {
        similarity: 70,
        title: 'Liveness Probe Misconfiguration',
        rootCause: 'Incorrect health check endpoint',
        resolution: 'Fixed liveness probe configuration',
        status: 'resolved',
      },
      {
        similarity: 55,
        title: 'Image Pull Errors',
        rootCause: 'Container registry authentication',
        resolution: 'Updated image pull secrets',
        status: 'resolved',
      },
    ],
    chartData: {
      logsOverTime: [
        { time: '10:00', count: 130 },
        { time: '10:15', count: 165 },
        { time: '10:30', count: 280 },
        { time: '10:45', count: 420 },
        { time: '11:00', count: 390 },
        { time: '11:15', count: 382 },
      ],
      severityDistribution: [
        { name: 'CRITICAL', value: 35, color: '#8B5CF6' },
        { name: 'ERROR', value: 30, color: '#EF4444' },
        { name: 'WARN', value: 25, color: '#F59E0B' },
        { name: 'INFO', value: 10, color: '#6B7280' },
      ],
      errorTypes: [
        { name: 'CrashLoopBackOff', count: 234 },
        { name: 'Health Check Failed', count: 156 },
        { name: 'OOMKilled', count: 89 },
      ],
    },
    timeline: [
      { time: '10:31', level: 'INFO', message: 'Pod started normally' },
      { time: '10:32', level: 'WARN', message: 'Container health check flapping' },
      { time: '10:33', level: 'ERROR', message: 'Container failed health check' },
      { time: '10:34', level: 'CRITICAL', message: 'Pod crash-loop-back-off: payment-service' },
      { time: '10:35', level: 'CRITICAL', message: 'Multiple pods in CrashLoopBackOff state' },
    ],
    commands: [
      'kubectl get pods -n production',
      'kubectl describe pod payment-service-xxx -n production',
      'kubectl logs payment-service-xxx -n production --previous',
      'kubectl top pods -n production',
    ],
    aiReport: {
      summary: 'Multiple Kubernetes pods experiencing CrashLoopBackOff state. Payment service is most affected with repeated container failures. Health checks are failing consistently.',
      impact: 'High impact - Payment processing completely offline. Order creation partially affected. User service experiencing degraded performance.',
      likelyCause: 'Resource exhaustion (likely memory) causing containers to be killed by OOM killer. Health check probes may be too aggressive or application startup time has increased.',
      suggestedFixes: [
        'Check pod resource requests and limits - increase memory allocation',
        'Review application logs for startup failures',
        'Adjust health check probe intervals and timeouts',
        'Consider implementing horizontal pod autoscaler',
      ],
      nextSteps: [
        'Set up resource monitoring and alerts',
        'Implement pod disruption budgets',
        'Add readiness probes to prevent traffic to unhealthy pods',
        'Review and optimize application memory usage',
      ],
    },
  },
  'network-timeout': {
    summary: {
      totalLogs: 987,
      noiseFiltered: 723,
      actionable: 264,
      criticalIncidents: 2,
    },
    incidentSummary: {
      title: 'Network Connectivity Issues',
      severity: 'warning',
      confidence: 89,
      rootCause: 'Upstream service timeouts and DNS resolution failures',
      affectedServices: ['API Gateway', 'External Integrations', 'Third-party APIs'],
      duration: '15 minutes',
      recommendations: [
        'Check DNS configuration',
        'Verify network connectivity',
        'Review timeout settings',
        'Check upstream service status',
      ],
    },
    logs: generateLogs('network-timeout', 100),
    clusters: [
      {
        id: 1,
        title: 'Upstream Timeouts',
        occurrences: 178,
        affectedServices: ['API Gateway', 'External Integrations'],
        severity: 'warning',
        duration: '15 minutes',
      },
      {
        id: 2,
        title: 'DNS Resolution Failures',
        occurrences: 89,
        affectedServices: ['All Services'],
        severity: 'critical',
        duration: '5 minutes',
      },
    ],
    historicalIncidents: [
      {
        similarity: 82,
        title: 'DNS Server Outage',
        rootCause: 'Internal DNS server failure',
        resolution: 'Failed over to backup DNS servers',
        status: 'resolved',
      },
      {
        similarity: 68,
        title: 'Load Balancer Issues',
        rootCause: 'AWS ELB configuration error',
        resolution: 'Worked with AWS support to resolve',
        status: 'resolved',
      },
      {
        similarity: 54,
        title: 'Network Partition',
        rootCause: 'VPC peering issue',
        resolution: 'Updated route tables',
        status: 'resolved',
      },
    ],
    chartData: {
      logsOverTime: [
        { time: '10:00', count: 110 },
        { time: '10:15', count: 145 },
        { time: '10:30', count: 198 },
        { time: '10:45', count: 245 },
        { time: '11:00', count: 187 },
        { time: '11:15', count: 202 },
      ],
      severityDistribution: [
        { name: 'WARN', value: 45, color: '#F59E0B' },
        { name: 'ERROR', value: 25, color: '#EF4444' },
        { name: 'CRITICAL', value: 15, color: '#8B5CF6' },
        { name: 'INFO', value: 15, color: '#6B7280' },
      ],
      errorTypes: [
        { name: 'Timeout', count: 178 },
        { name: 'DNS Error', count: 89 },
        { name: 'Connection Refused', count: 45 },
      ],
    },
    timeline: [
      { time: '10:31', level: 'INFO', message: 'Normal network activity' },
      { time: '10:32', level: 'WARN', message: 'Increased latency detected' },
      { time: '10:33', level: 'ERROR', message: 'Upstream connection timeout' },
      { time: '10:34', level: 'ERROR', message: 'DNS resolution failed' },
      { time: '10:35', level: 'WARN', message: 'Gateway timeout errors' },
    ],
    commands: [
      'nslookup api.example.com',
      'kubectl exec -it api-gateway-xxx -- curl -v http://upstream-service',
      'kubectl get endpoints -n production',
      'kubectl logs api-gateway-xxx -n production --tail=100',
    ],
    aiReport: {
      summary: 'Network connectivity issues affecting external service communication. Intermittent timeouts and DNS resolution failures causing degraded service for external integrations.',
      impact: 'Medium impact - External API calls failing, third-party integrations unavailable. Internal services functioning normally but external dependencies are affected.',
      likelyCause: 'DNS server issues or network routing problems. Could be related to recent network changes or upstream service degradation.',
      suggestedFixes: [
        'Verify DNS configuration and test resolution',
        'Check network connectivity to upstream services',
        'Review and increase timeout settings if appropriate',
        'Implement circuit breakers for external calls',
      ],
      nextSteps: [
        'Set up DNS monitoring and alerts',
        'Implement retry logic with exponential backoff',
        'Add fallback DNS servers',
        'Review network topology and redundancy',
      ],
    },
  },
  'memory-leak': {
    summary: {
      totalLogs: 1345,
      noiseFiltered: 987,
      actionable: 358,
      criticalIncidents: 3,
    },
    incidentSummary: {
      title: 'Memory Leak Detected',
      severity: 'critical',
      confidence: 91,
      rootCause: 'Unbounded memory growth in worker threads',
      affectedServices: ['Order Processing', 'Background Jobs', 'Analytics Service'],
      duration: '45 minutes',
      recommendations: [
        'Restart affected services',
        'Analyze memory profiles',
        'Review code for memory leaks',
        'Implement memory monitoring',
      ],
    },
    logs: generateLogs('memory-leak', 100),
    clusters: [
      {
        id: 1,
        title: 'Memory Exhaustion',
        occurrences: 267,
        affectedServices: ['Order Processing', 'Background Jobs'],
        severity: 'critical',
        duration: '45 minutes',
      },
      {
        id: 2,
        title: 'GC Pause Spikes',
        occurrences: 145,
        affectedServices: ['Analytics Service'],
        severity: 'warning',
        duration: '30 minutes',
      },
    ],
    historicalIncidents: [
      {
        similarity: 90,
        title: 'Buffer Leak in Image Processing',
        rootCause: 'Unclosed file handles',
        resolution: 'Fixed resource cleanup in image processing pipeline',
        status: 'resolved',
      },
      {
        similarity: 75,
        title: 'Cache Growth Issue',
        rootCause: 'Unbounded cache size',
        resolution: 'Implemented cache eviction policy',
        status: 'resolved',
      },
      {
        similarity: 60,
        title: 'Event Listener Leak',
        rootCause: 'Unremoved event listeners',
        resolution: 'Added proper cleanup in component lifecycle',
        status: 'resolved',
      },
    ],
    chartData: {
      logsOverTime: [
        { time: '10:00', count: 100 },
        { time: '10:15', count: 145 },
        { time: '10:30', count: 220 },
        { time: '10:45', count: 340 },
        { time: '11:00', count: 310 },
        { time: '11:15', count: 330 },
      ],
      severityDistribution: [
        { name: 'CRITICAL', value: 30, color: '#8B5CF6' },
        { name: 'ERROR', value: 25, color: '#EF4444' },
        { name: 'WARN', value: 35, color: '#F59E0B' },
        { name: 'INFO', value: 10, color: '#6B7280' },
      ],
      errorTypes: [
        { name: 'OOM Error', count: 267 },
        { name: 'GC Pause', count: 145 },
        { name: 'Memory Warning', count: 98 },
      ],
    },
    timeline: [
      { time: '10:31', level: 'INFO', message: 'Memory usage at 45%' },
      { time: '10:32', level: 'WARN', message: 'Memory usage at 65%' },
      { time: '10:33', level: 'WARN', message: 'GC pause duration: 300ms' },
      { time: '10:34', level: 'ERROR', message: 'Memory usage at 85%' },
      { time: '10:35', level: 'CRITICAL', message: 'Out of memory error - process killed' },
    ],
    commands: [
      'kubectl top pods -n production',
      'kubectl exec -it order-service-xxx -- heapdump',
      'kubectl logs order-service-xxx -n production --tail=500',
      'kubectl get hpa -n production',
    ],
    aiReport: {
      summary: 'Progressive memory leak detected in order processing and background job services. Memory usage has been steadily increasing over 45 minutes, leading to OOM kills and service restarts.',
      impact: 'High impact - Order processing failures, background job queue backing up. Analytics service experiencing performance degradation due to GC pauses.',
      likelyCause: 'Unbounded memory growth, possibly due to unclosed resources, growing cache, or memory leak in worker threads. GC pause patterns suggest heap exhaustion.',
      suggestedFixes: [
        'Immediately restart affected services to clear memory',
        'Take heap dumps for analysis',
        'Review code for unclosed resources and unbounded collections',
        'Implement memory limits and monitoring',
      ],
      nextSteps: [
        'Set up memory usage alerts at 70% threshold',
        'Implement regular heap profiling',
        'Add circuit breakers for memory-intensive operations',
        'Review and optimize memory allocation patterns',
      ],
    },
  },
  'api-rate-limit': {
    summary: {
      totalLogs: 1876,
      noiseFiltered: 1234,
      actionable: 642,
      criticalIncidents: 2,
    },
    incidentSummary: {
      title: 'API Rate Limit Exceeded',
      severity: 'warning',
      confidence: 88,
      rootCause: 'Sudden traffic spike exceeding configured limits',
      affectedServices: ['API Gateway', 'Rate Limiter', 'All Public APIs'],
      duration: '20 minutes',
      recommendations: [
        'Review rate limit configuration',
        'Implement auto-scaling',
        'Add caching layer',
        'Analyze traffic patterns',
      ],
    },
    logs: generateLogs('api-rate-limit', 100),
    clusters: [
      {
        id: 1,
        title: 'Rate Limit Violations',
        occurrences: 567,
        affectedServices: ['API Gateway', 'All Public APIs'],
        severity: 'warning',
        duration: '20 minutes',
      },
      {
        id: 2,
        title: 'Circuit Breaker Activations',
        occurrences: 234,
        affectedServices: ['Payment API', 'Order API'],
        severity: 'critical',
        duration: '8 minutes',
      },
    ],
    historicalIncidents: [
      {
        similarity: 80,
        title: 'Flash Crowd Event',
        rootCause: 'Viral content causing traffic spike',
        resolution: 'Implemented auto-scaling and CDN',
        status: 'resolved',
      },
      {
        similarity: 65,
        title: 'Bot Traffic Surge',
        rootCause: 'Aggressive web scraping',
        resolution: 'Implemented bot detection and blocking',
        status: 'resolved',
      },
      {
        similarity: 50,
        title: 'API Misuse',
        rootCause: 'Client integration bug',
        resolution: 'Worked with client to fix integration',
        status: 'resolved',
      },
    ],
    chartData: {
      logsOverTime: [
        { time: '10:00', count: 140 },
        { time: '10:15', count: 280 },
        { time: '10:30', count: 520 },
        { time: '10:45', count: 680 },
        { time: '11:00', count: 590 },
        { time: '11:15', count: 266 },
      ],
      severityDistribution: [
        { name: 'WARN', value: 50, color: '#F59E0B' },
        { name: 'ERROR', value: 20, color: '#EF4444' },
        { name: 'CRITICAL', value: 15, color: '#8B5CF6' },
        { name: 'INFO', value: 15, color: '#6B7280' },
      ],
      errorTypes: [
        { name: '429 Too Many Requests', count: 567 },
        { name: 'Circuit Breaker Open', count: 234 },
        { name: 'Queue Full', count: 89 },
      ],
    },
    timeline: [
      { time: '10:31', level: 'INFO', message: 'Normal API traffic' },
      { time: '10:32', level: 'WARN', message: 'Traffic increase detected' },
      { time: '10:33', level: 'WARN', message: 'Rate limit approaching threshold' },
      { time: '10:34', level: 'ERROR', message: '429 Too Many Requests' },
      { time: '10:35', level: 'CRITICAL', message: 'Circuit breaker opened for payment API' },
    ],
    commands: [
      'kubectl get hpa -n production',
      'kubectl logs api-gateway-xxx -n production --tail=1000',
      'kubectl get configmap rate-limiter -n production -o yaml',
      'kubectl scale deployment api-gateway --replicas=10 -n production',
    ],
    aiReport: {
      summary: 'API rate limit thresholds being exceeded due to traffic spike. Multiple services are returning 429 errors. Circuit breakers have activated for critical services to prevent cascade failures.',
      impact: 'Medium impact - API degradation for legitimate users. Some services temporarily unavailable due to circuit breaker activation. User experience degraded.',
      likelyCause: 'Legitimate traffic spike (possible flash crowd) or abusive traffic patterns. Current rate limits may be too conservative for current load.',
      suggestedFixes: [
        'Review and adjust rate limit thresholds',
        'Scale up API gateway instances',
        'Implement request queuing for non-critical operations',
        'Add caching for frequently accessed endpoints',
      ],
      nextSteps: [
        'Implement auto-scaling based on traffic patterns',
        'Set up traffic anomaly detection',
        'Review and optimize rate limiting strategy',
        'Add CDN for static content and API responses',
      ],
    },
  },
};
