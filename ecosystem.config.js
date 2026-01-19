module.exports = {
  apps: [{
    name: 'visual-page-hierarchy',
    script: 'npm',
    args: 'start',
    cwd: '/home/ubuntu/app',
    env: { NODE_ENV: 'production', PORT: 3000 },
    instances: 'max',
    exec_mode: 'cluster'
  }]
};
