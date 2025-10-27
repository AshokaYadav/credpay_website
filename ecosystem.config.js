module.exports = {
  apps: [{
    name: 'KradPay_Frontend',
    script: 'npm',
    args: 'start',
    cwd: '/root/KredPay_Frontend/credpaykashish-application',
    env: {
      NODE_ENV: 'production',
      PORT: 3031
    },
    instances: 1,
    exec_mode: 'fork',
    watch: false,
    max_memory_restart: '1G',
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_file: './logs/combined.log',
    time: true
  }]
};