export default {
  id: 'devops-tools', title: 'Kubernetes, Terraform & Monitoring', icon: 'kubernetes', color: '#059669', desc: 'Run, describe and watch systems the way DevOps teams do.', level: 'Intermediate to Advanced',
  lectures: [
    // ───────────────────────────────────────── 1
    {
      id: 'devops-culture-dora', title: 'DevOps, SRE and the delivery lifecycle', minutes: 18, part: 'Part 1 · How the work flows',
      summary: 'What DevOps really changes, how SRE fits in, and the five DORA metrics that show whether delivery is healthy.',
      blocks: [
        { t: 'h', text: 'A way of working, then tools' },
        { t: 'p', text: 'For years, developers were rewarded for shipping change and operations staff were rewarded for keeping things still. Each side did its job well and the product suffered. **DevOps** removes that wall: the people who build a service share responsibility for how it runs, and automation carries the repetitive work between them.' },
        { t: 'p', text: '**Site Reliability Engineering (SRE)** is one concrete way to do it, started at Google. It treats operations as an engineering problem: set a target for reliability, measure it, and write software to remove manual work. Job titles blur, so read the description rather than the headline.' },
        { t: 'table', title: 'Three roles you will see in job posts', head: ['Role', 'Main question', 'Typical output'], rows: [
          ['DevOps Engineer', 'How does a change reach production safely and quickly?', 'Pipelines, infrastructure code, environments'],
          ['SRE', 'Is the service reliable enough, and what is the cheapest way to keep it so?', 'SLOs (reliability targets), alerts, incident reviews, automation'],
          ['Platform Engineer', 'How can product teams do this themselves without becoming experts?', 'Templates, self-service tools, a paved road'],
        ] },
        { t: 'h', text: 'The lifecycle is a loop' },
        { t: 'diagram', kind: 'flow', title: 'One change, from idea to feedback', direction: 'row', caption: 'The last step feeds the first. A team without that arrow is only doing delivery, not learning.', steps: [
          { label: 'Plan', sub: 'small, clear change', tone: 'gray' },
          { label: 'Code', sub: 'branch and review', tone: 'violet' },
          { label: 'Build and test', sub: 'CI, one artifact', tone: 'cyan' },
          { label: 'Release', sub: 'gradual rollout', tone: 'amber' },
          { label: 'Operate', sub: 'run and watch', tone: 'green' },
          { label: 'Learn', sub: 'metrics, incidents', tone: 'pink' },
        ] },
        { t: 'p', text: 'The key word in that picture is **artifact**: the exact thing you built, usually a container image. Build it once, then move that same image through test, staging and production. If you rebuild for each environment, you are testing one thing and shipping another.' },
        { t: 'hand', text: 'Build once, promote many times. If someone says "I rebuilt it for prod", ask what exactly was tested.' },
        { t: 'h3', text: 'One change, followed all the way' },
        { t: 'p', text: 'A shopper cannot apply a discount code with a space in it. Here is the loop for that one small fix.' },
        { t: 'steps', items: [
          { title: 'Plan', text: 'A ticket: "trim spaces from discount codes". Small and clear.' },
          { title: 'Code', text: 'A branch with a three line change and a test. A colleague reviews it.' },
          { title: 'Build and test', text: 'CI runs the tests and builds image `shop:8f21c0a` once.' },
          { title: 'Release', text: 'That image goes to staging, then to 5 percent of production.' },
          { title: 'Operate', text: 'Error rate and checkout success are watched for ten minutes.' },
          { title: 'Learn', text: 'Rollout completes. The ticket notes that validation had no test before, and now has one.' },
        ] },
        { t: 'diagram', kind: 'seq', title: 'Hand-offs without a wall', caption: 'The last arrow is the point: feedback returns to the person who can act on it.', actors: ['developer', 'pipeline', 'production', 'dashboards'], messages: [
          { from: 0, to: 1, text: 'merge the change' },
          { from: 1, to: 1, text: 'test and build once' },
          { from: 1, to: 2, text: 'release gradually' },
          { from: 2, to: 3, text: 'metrics and logs' },
          { from: 3, to: 0, text: 'the same developer sees the effect', dashed: true },
        ] },
        { t: 'table', title: 'Words used in this topic', head: ['Word', 'Plain meaning'], rows: [
          ['**Pipeline**', 'A chain of automated steps from a commit to a release'],
          ['**Environment**', 'One running copy with its own settings: test, staging, production'],
          ['**Rollback**', 'Returning to the previous good version'],
          ['**Feature flag**', 'A switch in settings that turns a feature on or off without a new release'],
          ['**Incident**', 'An event that hurts users and needs a response now'],
        ] },
        { t: 'h', text: 'Ideas that make the loop work' },
        { t: 'cards', items: [
          { title: 'Small batches', text: 'A 40 line change is reviewed properly and, if it breaks, the cause is obvious. A 4,000 line change gets a tired approval.' },
          { title: 'Everything as code', text: 'Servers, pipelines, dashboards and alert rules live in Git, so they are reviewed, versioned and repeatable.' },
          { title: 'Less toil', text: 'Toil is manual, repetitive work that grows with the service and leaves nothing behind. Automate it away.' },
          { title: 'Blameless learning', text: 'After a failure, ask what allowed it, not who did it. People hide mistakes when they fear punishment.' },
        ] },
        { t: 'analogy', title: 'In real life', text: 'An aircraft crew and ground staff do not argue about whose plane it is. They share checklists, report near misses openly and fix the checklist, so the next flight is safer than this one.' },
        { t: 'h', text: 'The DORA metrics' },
        { t: 'p', text: '**DORA** (DevOps Research and Assessment) is a long running research programme on software delivery. It gives you five measures, split into two groups: how fast change moves (**throughput**) and how often it goes wrong (**instability**). You will hear "the four key metrics"; that is the older set, and a fifth has since been added.' },
        { t: 'table', title: 'The five delivery metrics', head: ['Group', 'Metric', 'What you measure', 'A common way to improve it'], rows: [
          ['Throughput', 'Change lead time', 'Commit to running in production', 'Smaller changes, faster tests'],
          ['Throughput', 'Deployment frequency', 'How often you deploy', 'Automate releases, decouple services'],
          ['Throughput', 'Failed deployment recovery time', 'Time to recover from a bad deployment', 'Fast rollback, feature flags'],
          ['Instability', 'Change fail rate', 'Share of deployments needing a rollback or hotfix', 'Progressive delivery, better tests'],
          ['Instability', 'Deployment rework rate', 'Share of deployments that are unplanned fixes for production incidents', 'Fix root causes, not symptoms'],
        ] },
        { t: 'callout', kind: 'info', title: 'Older names', text: 'Recovery time used to be called MTTR (mean time to restore). The newer name is narrower: it is about failures caused by a deployment, not a power cut at your cloud provider.' },
        { t: 'h', text: 'Measuring without fooling yourself' },
        { t: 'p', text: 'You need two kinds of record: when each commit was made, and when each deployment happened and whether it needed a fix. Git has the first. Your pipeline can write the second.' },
        { t: 'code', lang: 'bash', title: 'Lead time for the commits in one release', code: `PREVIOUS=v1.8.0
CURRENT=v1.9.0
DEPLOYED_AT=$(git log -1 --format=%ct "$CURRENT")

git log --format='%h %ct' "$PREVIOUS..$CURRENT" |
while read -r sha committed_at; do
  echo "$sha $(( (DEPLOYED_AT - committed_at) / 3600 ))h"
done`,
          notes: [
            { line: 1, text: 'Two release tags. Everything between them went out in this deployment.' },
            { line: 3, text: 'A stand-in for the deploy time: the time of the released commit. A real pipeline records the actual moment production was updated.' },
            { line: 5, text: 'The two dots mean: commits reachable from the new tag but not from the old one. %ct is the commit time in seconds.' },
            { line: 7, text: 'Hours each commit waited. Report the median, because one forgotten branch ruins an average.' },
          ] },
        { t: 'hand', text: 'Never turn these into a personal score. The day a metric decides a bonus, people start gaming it: tiny empty deployments, incidents quietly renamed.' },
        { t: 'quiz', q: 'A team deploys twenty times a day, and a quarter of those deployments are urgent fixes for problems the previous ones caused. What is the fairest reading?', options: ['Delivery is excellent because frequency is high', 'Throughput is high but instability is also high, so speed alone is misleading', 'Lead time must be long', 'The team should stop measuring change fail rate'], answer: 1, why: 'DORA pairs throughput with instability for exactly this reason. A high rate of unplanned fix deployments shows rework, whatever the frequency says.' },
        { t: 'h3', text: 'Walkthrough: the five metrics from one week' },
        { t: 'p', text: 'A team deployed 10 times. Two of those deployments broke something and needed a fix, which took 20 and 40 minutes. One further deployment was an unplanned hotfix for one of those incidents, and the second was rolled back.' },
        { t: 'table', title: 'The numbers, and how each was counted', head: ['Metric', 'Calculation', 'Value'], rows: [
          ['Deployment frequency', '10 in 5 working days', '2 per day'],
          ['Change fail rate', '2 of 10 needed a rollback or hotfix', '20%'],
          ['Deployment rework rate', '1 of 10 was an unplanned fix', '10%'],
          ['Recovery time', 'Median of 20 and 40 minutes', '30 minutes'],
          ['Change lead time', 'Median hours from commit to production, here of 2, 3, 5, 6 and 70', '5 hours'],
        ] },
        { t: 'p', text: 'The lead times show why you report the median: the average of those five is 17 hours, dragged up by one branch that sat for three days.' },
        { t: 'h', text: 'Where to start on a struggling team' },
        { t: 'steps', items: [
          { title: 'Map the path', text: 'Write every step from commit to production and how long each one waits. Waiting usually dwarfs working.' },
          { title: 'Fix the longest wait', text: 'Often it is manual approval, a slow test suite or one shared test environment.' },
          { title: 'Make rollback boring', text: 'A team that can undo in two minutes is willing to deploy often.' },
          { title: 'Measure again', text: 'Compare with your own past, not with another company that runs a different kind of system.' },
        ] },
        { t: 'compare', left: { title: 'DevOps in name only', tone: 'bad', items: ['A new "DevOps team" that sits between dev and ops', 'Tickets to get a test environment', 'Releases every quarter, on a weekend', 'Postmortems that name a culprit'] }, right: { title: 'DevOps in practice', tone: 'good', items: ['Product teams own their services in production', 'Self-service environments from code', 'Small releases on ordinary weekdays', 'Reviews that end in a system change'] } },
        { t: 'quiz', q: 'Which of these is the best example of toil?', options: ['Designing a new autoscaling policy', 'Writing a postmortem after a major outage', 'Reviewing a Terraform pull request', 'Restarting the same stuck worker by hand every few days'], answer: 3, why: 'Toil is manual, repetitive, automatable and leaves no lasting value. The other three need judgement and improve the system.' },
        { t: 'table', title: 'Adoption problems: symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['Deployments are rare and large', 'Releasing is painful and manual', 'Automate the most painful step first'],
          ['The same incident repeats', 'Reviews end in "be more careful"', 'End them with a change to a test, alert or pipeline'],
          ['Metrics look great, users are unhappy', 'Only delivery is measured', 'Add reliability targets users would feel'],
          ['One person knows how to deploy', 'The steps live in their head', 'Write them as code in the repository'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Take any project of yours and write its path from commit to running, one line per step, with the waiting time beside each. A correct result is a list where you can point to the single longest wait and name one change that would shrink it.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'How would you explain DevOps without naming a tool?', a: 'Shared ownership of a service from idea to production, small and frequent changes, automation of the path, and feedback from production back into planning. Tools only support those habits.' },
          { q: 'What is the difference between DevOps and SRE?', a: 'DevOps is a set of principles about collaboration and fast, safe delivery. SRE is a specific engineering practice that applies them with reliability targets, error budgets, limits on toil and structured incident response.' },
          { q: 'Name the DORA metrics.', a: 'Change lead time, deployment frequency and failed deployment recovery time measure throughput. Change fail rate and deployment rework rate measure instability. Many people still quote the older set of four.' },
          { q: 'A manager wants to rank engineers by deployment frequency. What do you say?', a: 'These measure a team and a system, not a person. Ranking individuals invites gaming and punishes people who do slow, necessary work. Use the trend to find bottlenecks in the pipeline.' },
        ] },
        { t: 'keypoints', items: [
          'DevOps is shared ownership and fast feedback. SRE applies software engineering to reliability.',
          'Build one artifact and promote it through environments.',
          'DORA: three throughput metrics and two instability metrics. Read them together.',
          'Small changes and easy rollback improve both speed and safety.',
          'Use metrics to find system problems, never to rank people.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 2
    {
      id: 'k8s-architecture-workloads', title: 'Kubernetes architecture and workloads', minutes: 21, part: 'Part 2 · Kubernetes',
      summary: 'What each component does when you apply a file, and how to choose between Deployment, StatefulSet, DaemonSet and Job.',
      blocks: [
        { t: 'h', text: 'Inside the cluster' },
        { t: 'p', text: 'You already know the promise: declare a desired state and Kubernetes keeps reality matching it. Interviews for DevOps roles go one level down and ask **who** does that work. The answer is a **control plane** that makes decisions and **worker nodes** that run your containers.' },
        { t: 'diagram', kind: 'graph', title: 'Everything talks through the API server', caption: 'No component edits the database directly except the API server.', nodes: [
          { id: 'you', label: 'kubectl / CI', x: 6, y: 45, tone: 'gray' },
          { id: 'api', label: 'API server', x: 40, y: 45, tone: 'green' },
          { id: 'etcd', label: 'etcd', x: 40, y: 8, tone: 'amber' },
          { id: 'sched', label: 'scheduler', x: 70, y: 12, tone: 'violet' },
          { id: 'ctrl', label: 'controller manager', x: 40, y: 88, tone: 'violet' },
          { id: 'kubelet', label: 'kubelet (node)', x: 76, y: 55, tone: 'cyan' },
          { id: 'runtime', label: 'containerd', x: 94, y: 88, tone: 'cyan' },
        ], edges: [
          { from: 'you', to: 'api', label: 'HTTPS', directed: true },
          { from: 'api', to: 'etcd', label: 'store', directed: true },
          { from: 'sched', to: 'api', label: 'watch', directed: true },
          { from: 'ctrl', to: 'api', label: 'watch', directed: true },
          { from: 'kubelet', to: 'api', label: 'watch', directed: true },
          { from: 'kubelet', to: 'runtime', label: 'CRI', directed: true },
        ] },
        { t: 'table', title: 'Who does what, and what breaks without it', head: ['Component', 'Job', 'If it stops'], rows: [
          ['API server', 'Front door: authenticates, checks permissions, validates, stores', 'No changes and no `kubectl`. Running pods keep running'],
          ['etcd', 'Consistent key-value store of all cluster state', 'The cluster has no memory. Back it up'],
          ['Scheduler', 'Picks a node for each pod that has none', 'New pods stay `Pending`'],
          ['Controller manager', 'Runs the loops for Deployments, nodes, Jobs and more', 'Nothing gets replaced or rolled out'],
          ['kubelet', 'Agent on each node that starts pods and reports health', 'The node turns `NotReady`'],
          ['Container runtime', 'Pulls images and runs containers (containerd or CRI-O)', 'Pods on that node cannot start'],
          ['kube-proxy or CNI replacement', 'Makes Service addresses route to pods', 'Service traffic breaks'],
        ] },
        { t: 'hand', text: 'A favourite interview question: the control plane is down, is the site down? Usually not at once. Existing pods and routes carry on; you just cannot change or heal anything.' },
        { t: 'analogy', title: 'An airport control tower', text: 'The API server is the radio channel everyone must use. etcd is the flight board that records the plan. The scheduler assigns gates, the controllers notice missing or late flights, and each kubelet is the ground crew at one gate. Crews do not phone each other. They watch the board and act.' },
        { t: 'diagram', kind: 'tree', title: 'The parts and where they run', root: { label: 'cluster', children: [
          { label: 'control plane', sub: 'decides', children: [{ label: 'API server' }, { label: 'etcd' }, { label: 'scheduler' }, { label: 'controller manager' }] },
          { label: 'worker node', sub: 'runs your pods', children: [{ label: 'kubelet' }, { label: 'container runtime' }, { label: 'kube-proxy or CNI' }] },
        ] } },
        { t: 'h', text: 'What happens after apply' },
        { t: 'diagram', kind: 'seq', title: 'From a file to a running container', actors: ['You', 'API server', 'Controllers', 'Scheduler', 'kubelet'], messages: [
          { from: 0, to: 1, text: 'apply Deployment (replicas: 3)' },
          { from: 2, to: 1, text: 'create a ReplicaSet, then 3 pods' },
          { from: 3, to: 1, text: 'bind each pod to a node' },
          { from: 4, to: 1, text: 'which pods are mine?' },
          { from: 1, to: 4, text: 'these two', dashed: true },
          { from: 4, to: 1, text: 'pulled, started, Ready' },
        ] },
        { t: 'p', text: 'Nobody calls anybody in a chain. Each part **watches** the API server, notices work that belongs to it, and does it. That is why the system recovers after a restart: it compares desired with actual again, instead of replaying lost commands. This is called **reconciliation**.' },
        { t: 'h', text: 'Pick the right workload' },
        { t: 'table', title: 'Workload objects', head: ['Object', 'Use it for', 'Identity', 'Example'], rows: [
          ['Deployment', 'Stateless services', 'Pods are interchangeable', 'A web API'],
          ['StatefulSet', 'Members that need a stable name and their own disk', '`db-0`, `db-1`, ordered', 'A database or message broker'],
          ['DaemonSet', 'One pod on every (matching) node', 'One per node', 'Log or metrics agent'],
          ['Job', 'Run to completion, retry on failure', 'Finishes', 'A database migration'],
          ['CronJob', 'A Job on a schedule', 'Creates Jobs', 'A nightly backup'],
        ] },
        { t: 'h', text: 'A production-shaped Deployment' },
        { t: 'code', lang: 'yaml', title: 'orders-deployment.yaml', code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: orders
  namespace: shop
spec:
  replicas: 3
  revisionHistoryLimit: 5
  selector:
    matchLabels: { app: orders }
  strategy:
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  template:
    metadata:
      labels: { app: orders }
    spec:
      topologySpreadConstraints:
        - maxSkew: 1
          topologyKey: topology.kubernetes.io/zone
          whenUnsatisfiable: ScheduleAnyway
          labelSelector:
            matchLabels: { app: orders }
      initContainers:
        - name: log-shipper
          image: registry.example.com/log-shipper:2.3.0
          restartPolicy: Always
      containers:
        - name: app
          image: registry.example.com/orders:1.9.0
          ports:
            - containerPort: 8080`,
          notes: [
            { line: 5, text: 'A namespace is a folder for names, permissions and quotas. Not a security wall by itself.' },
            { line: 9, text: 'The selector must match the pod labels on line 17, and it cannot be changed later.' },
            { line: 14, text: 'Never drop below three ready pods during a rollout: add one new pod first, then remove an old one.' },
            { line: 21, text: 'Spread copies across zones so one data centre failing does not take all of them.' },
            { line: 28, text: 'restartPolicy: Always inside initContainers makes a native sidecar: it starts before the app and keeps running beside it.' },
            { line: 31, text: 'A specific version, never latest, so a rollback means something.' },
          ] },
        { t: 'quiz', q: 'You need a log collecting agent on every node of a cluster, including nodes added next week. Which object fits?', options: ['A DaemonSet', 'A Deployment with a high replica count', 'A StatefulSet', 'A CronJob that runs every minute'], answer: 0, why: 'A DaemonSet places one pod on each matching node and automatically covers new nodes. Replica counts in a Deployment say nothing about placement.' },
        { t: 'h3', text: 'Walkthrough: roll orders from 1.9.0 to 1.10.0' },
        { t: 'p', text: 'With 3 replicas, `maxSurge: 1` and `maxUnavailable: 0`, the Deployment creates a second **ReplicaSet** (the object that keeps N pods of one template) and shifts pods across one at a time.' },
        { t: 'table', title: 'Pods per ReplicaSet', head: ['Step', 'Old (1.9.0)', 'New (1.10.0)', 'Ready'], rows: [['Start', '3', '0', '3'], ['Surge', '3', '1 starting', '3'], ['New one Ready', '2', '1', '3'], ['Repeat', '1', '2', '3'], ['Done', '0', '3', '3']] },
        { t: 'code', lang: 'bash', title: 'Watch it, and undo it', code: `kubectl set image -n shop deployment/orders app=registry.example.com/orders:1.10.0
kubectl rollout status -n shop deployment/orders
kubectl get replicasets -n shop -l app=orders
kubectl rollout undo -n shop deployment/orders`, notes: [
          { line: 1, text: 'app is the container name from the manifest.' },
          { line: 2, text: 'Waits until every replica runs the new version, or reports that progress stalled.' },
          { line: 3, text: 'The old ReplicaSet stays with 0 pods. It is the rollback.' },
          { line: 4, text: 'Scales the previous ReplicaSet up again.' },
        ] },
        { t: 'diagram', kind: 'flow', title: 'Why the old ReplicaSet is kept', caption: 'revisionHistoryLimit says how many old ones are kept.', steps: [
          { label: 'undo', tone: 'violet' },
          { label: 'old template scaled up', tone: 'cyan' },
          { label: 'new one scaled down', tone: 'amber' },
          { label: 'same rules as any rollout', tone: 'green' },
        ] },
        { t: 'h', text: 'Jobs and schedules' },
        { t: 'code', lang: 'yaml', title: 'nightly-report.yaml', code: `apiVersion: batch/v1
kind: CronJob
metadata:
  name: nightly-report
spec:
  schedule: "30 1 * * *"
  timeZone: "Asia/Kolkata"
  concurrencyPolicy: Forbid
  jobTemplate:
    spec:
      backoffLimit: 3
      activeDeadlineSeconds: 900
      template:
        spec:
          restartPolicy: Never
          containers:
            - name: report
              image: registry.example.com/reports:4.1.0
              args: ["--day=yesterday"]`,
          notes: [
            { line: 6, text: 'Cron syntax: minute, hour, day of month, month, day of week. This is 01:30 every day.' },
            { line: 7, text: 'Without this, the schedule follows the time zone of the controller manager, usually UTC.' },
            { line: 8, text: 'Skip a run while the previous one is still going, so two copies never write the same report.' },
            { line: 11, text: 'Give up after three retries.' },
            { line: 12, text: 'Kill a hung job after 15 minutes.' },
          ] },
        { t: 'hand', text: 'Write every Job so that running it twice is harmless. A retry or a missed schedule will happen one day.' },
        { t: 'h', text: 'Placement: why a pod lands where it does' },
        { t: 'p', text: 'The scheduler first **filters** nodes that cannot run the pod (not enough requested CPU or memory, a taint it does not tolerate, a volume in another zone), then **scores** the rest. A **taint** on a node repels pods; a **toleration** on a pod allows it back. **Affinity** attracts a pod towards nodes or other pods.' },
        { t: 'callout', kind: 'mistake', title: 'Deleting the pod does not delete the app', text: 'If a Deployment owns it, a new pod appears within seconds. Change or delete the **owner**. Follow `ownerReferences`: pod, then ReplicaSet, then Deployment.' },
        { t: 'quiz', q: 'The scheduler process in a cluster has crashed. What do you expect?', options: ['All running containers stop immediately', 'The API server rejects every request', 'Newly created pods stay Pending while existing pods keep running', 'Nodes delete their pods'], answer: 2, why: 'The scheduler only assigns nodes to unscheduled pods. Pods already bound to a node are managed by that node kubelet.' },
        { t: 'table', title: 'Workload problems: symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['Pod `Pending`', 'No node satisfies requests, taints or volume zone', '`kubectl describe pod` and read Events'],
          ['Rollout never finishes', 'New pods never become Ready', 'Check logs and the readiness probe; undo'],
          ['CronJob runs at the wrong hour', 'No `timeZone`', 'Set it'],
          ['Many old failed Jobs pile up', 'History not limited', '`failedJobsHistoryLimit` or `ttlSecondsAfterFinished`'],
          ['A deleted pod comes back', 'A controller owns it', 'Scale or delete the owner'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'On a practice cluster run `kubectl create deployment web --image=nginx:alpine --replicas=2`, then `kubectl get pod NAME -o jsonpath="{.metadata.ownerReferences[0].kind}"`. A correct result prints `ReplicaSet`. Run the same on that ReplicaSet and it prints `Deployment`.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'Walk me through what happens when you apply a Kubernetes Deployment.', a: 'The API server authenticates, authorises, runs admission checks and stores the object in etcd. The Deployment controller creates a ReplicaSet, which creates pods. The scheduler assigns each pod a node. The kubelet on that node asks the runtime to pull and start containers and reports status back.' },
          { q: 'When would you use a StatefulSet instead of a Deployment?', a: 'When each replica needs a stable network name, its own persistent volume and ordered start or update, as in many databases and brokers. It gives identity, not replication: the application still has to copy data between members.' },
          { q: 'What is a sidecar?', a: 'A helper container in the same pod, sharing its network and volumes, such as a log shipper or proxy. A native sidecar is an init container with restartPolicy Always, so it starts first, stays up and does not stop a Job from completing.' },
          { q: 'What is the difference between a taint and node affinity?', a: 'A taint lets a node push pods away unless they tolerate it. Affinity is a pod preference or requirement to be near certain nodes or pods. A toleration permits placement but does not force it.' },
        ] },
        { t: 'keypoints', items: [
          'The API server is the only door to cluster state, which lives in etcd.',
          'Components watch and reconcile; nothing relies on a one-time command.',
          'Deployment for stateless, StatefulSet for identity and disks, DaemonSet per node, Job and CronJob for finite work.',
          'Spread replicas across zones and use `maxUnavailable: 0` when capacity matters.',
          'Jobs must be safe to run twice.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 3
    {
      id: 'k8s-services-gateway', title: 'Services, Ingress and Gateway API', minutes: 20, part: 'Part 2 · Kubernetes',
      summary: 'How traffic finds pods that keep changing, how it enters the cluster, and how to lock down who may talk to whom.',
      blocks: [
        { t: 'h', text: 'Pods move, names stay' },
        { t: 'p', text: 'Every pod gets its own IP address, and that address dies with the pod. A **Service** gives a group of pods one stable name and virtual address. It finds members by label, and only **ready** pods receive traffic.' },
        { t: 'p', text: 'Behind the scenes, Kubernetes writes the current ready addresses into **EndpointSlice** objects, and kube-proxy (or your network plugin) programs each node to spread connections across them. The Service address belongs to no network card, which is why pinging it often fails even when it works.' },
        { t: 'table', title: 'Service types', head: ['Type', 'Reachable from', 'Use'], rows: [
          ['`ClusterIP` (default)', 'Inside the cluster', 'Service to service calls'],
          ['`NodePort`', 'A high port on every node', 'Labs, or behind your own load balancer'],
          ['`LoadBalancer`', 'Outside, through a cloud load balancer', 'Non-HTTP traffic, or the entry point of a gateway'],
          ['Headless (`clusterIP: None`)', 'DNS returns pod addresses directly', 'StatefulSets, client-side balancing'],
          ['`ExternalName`', 'A DNS alias to an outside host', 'Pointing at an external database'],
        ] },
        { t: 'code', lang: 'yaml', title: 'orders-service.yaml', code: `apiVersion: v1
kind: Service
metadata:
  name: orders
  namespace: shop
spec:
  selector:
    app: orders
  ports:
    - name: http
      port: 80
      targetPort: 8080`,
          notes: [
            { line: 4, text: 'The name becomes DNS: orders inside the shop namespace, orders.shop from elsewhere.' },
            { line: 8, text: 'Matches pod labels. One typo gives a Service with no endpoints and no error message.' },
            { line: 11, text: 'The port clients use on the Service.' },
            { line: 12, text: 'The port the container actually listens on.' },
          ] },
        { t: 'code', lang: 'bash', title: 'Prove that a Service has somewhere to send traffic', code: `kubectl get endpointslices -n shop -l kubernetes.io/service-name=orders
kubectl get pods -n shop --show-labels
kubectl run probe -n shop --rm -it --restart=Never --image=curlimages/curl -- curl -sS http://orders/healthz`,
          notes: [
            { line: 1, text: 'Empty addresses mean the selector matches nothing, or no matching pod is Ready.' },
            { line: 2, text: 'Compare these labels with the selector, character by character.' },
            { line: 3, text: 'A throwaway pod that tests from inside, using real cluster DNS. It is deleted on exit.' },
          ] },
        { t: 'hand', text: 'Service does not work? Check endpoints before anything else. It is the fastest fork in the road: labels and readiness on one side, network on the other.' },
        { t: 'quiz', q: 'A Service has no addresses in its EndpointSlices, although three pods show Running. What is the most likely cause?', options: ['The Service type should be NodePort', 'Cluster DNS is down', 'The pods are not Ready or their labels do not match the selector', 'The cloud load balancer is still being created'], answer: 2, why: 'Endpoints come from pods that match the selector and pass readiness. Running is not the same as Ready, and DNS has nothing to do with endpoint membership.' },
        { t: 'analogy', title: 'A company switchboard', text: 'Staff move desks all the time. Callers dial the department number, and the switchboard connects them to whoever is at a desk and free. A Service is that department number. A Gateway is the front reception that decides which department an outside caller wants.' },
        { t: 'h3', text: 'Walkthrough: one call from web to orders' },
        { t: 'diagram', kind: 'seq', title: 'Inside the cluster', caption: 'The addresses are examples. The port changes from 80 to targetPort 8080 on the way.', actors: ['web pod', 'cluster DNS', 'node routing rules', 'orders pod'], messages: [
          { from: 0, to: 1, text: 'what is orders.shop?' },
          { from: 1, to: 0, text: 'Service address 10.96.40.7', dashed: true },
          { from: 0, to: 2, text: 'connect to 10.96.40.7:80' },
          { from: 2, to: 2, text: 'pick one Ready pod address' },
          { from: 2, to: 3, text: 'connect to 10.244.2.18:8080' },
          { from: 3, to: 0, text: 'response', dashed: true },
        ] },
        { t: 'table', title: 'The full DNS name and its short forms', head: ['You write', 'Works from'], rows: [
          ['`orders`', 'Pods in the `shop` namespace'],
          ['`orders.shop`', 'Any namespace'],
          ['`orders.shop.svc.cluster.local`', 'Anywhere in the cluster; the full form'],
        ] },
        { t: 'h', text: 'Getting HTTP in from outside' },
        { t: 'p', text: 'Giving every service its own cloud load balancer is costly and messy. Instead, one entry point reads the hostname and path and routes to the right Service. The older object for this is **Ingress**. It is stable but frozen: new features go to **Gateway API**.' },
        { t: 'callout', kind: 'warn', title: 'ingress-nginx is retired', text: 'The community `ingress-nginx` controller stopped receiving fixes, including security fixes, in March 2026. The Ingress API itself still works with other controllers. If you inherit a cluster running the retired controller, plan the migration; this is a realistic interview scenario.' },
        { t: 'diagram', kind: 'layers', title: 'Gateway API splits the job between people', layers: [
          { label: 'GatewayClass', sub: 'which controller implements gateways. Owned by the infrastructure provider', tone: 'gray' },
          { label: 'Gateway', sub: 'listeners, ports, TLS certificates. Owned by the platform team', tone: 'violet' },
          { label: 'HTTPRoute', sub: 'hostnames, paths, weights. Owned by the application team', tone: 'cyan' },
          { label: 'Service', sub: 'stable name for pods', tone: 'amber' },
          { label: 'Pods', sub: 'your containers', tone: 'green' },
        ] },
        { t: 'code', lang: 'yaml', title: 'gateway-and-route.yaml', code: `apiVersion: gateway.networking.k8s.io/v1
kind: Gateway
metadata:
  name: public
  namespace: edge
spec:
  gatewayClassName: envoy
  listeners:
    - name: https
      protocol: HTTPS
      port: 443
      tls:
        certificateRefs:
          - name: shop-tls
      allowedRoutes:
        namespaces:
          from: All
---
apiVersion: gateway.networking.k8s.io/v1
kind: HTTPRoute
metadata:
  name: orders
  namespace: shop
spec:
  parentRefs:
    - name: public
      namespace: edge
  hostnames: ["shop.example.com"]
  rules:
    - matches:
        - path: { type: PathPrefix, value: /orders }
      backendRefs:
        - name: orders
          port: 80
          weight: 90
        - name: orders-canary
          port: 80
          weight: 10`,
          notes: [
            { line: 7, text: 'Names a GatewayClass installed by your chosen controller, for example Envoy Gateway or a cloud provider implementation.' },
            { line: 14, text: 'A TLS Secret in the same namespace. A tool such as cert-manager can create and renew it.' },
            { line: 17, text: 'Allows every namespace to attach routes. In shared clusters, use a label selector instead.' },
            { line: 26, text: 'The route asks to attach to the Gateway above it in the traffic path.' },
            { line: 35, text: 'Built-in traffic splitting: 90 percent stable, 10 percent canary. Ingress needed vendor annotations for this.' },
          ] },
        { t: 'p', text: 'Gateway API types are **custom resource definitions** (CRDs: extra object kinds added to a cluster). A fresh cluster may not have them, so you install the CRDs and a controller. When a route does nothing, read its `status.conditions`: it says whether it was accepted and whether its backends were found.' },
        { t: 'diagram', kind: 'graph', title: 'The path from the internet', nodes: [
          { id: 'u', label: 'internet', x: 6, y: 50, tone: 'violet' },
          { id: 'g', label: 'Gateway :443', x: 30, y: 50, tone: 'cyan' },
          { id: 'r', label: 'HTTPRoute /orders', x: 54, y: 50, tone: 'amber' },
          { id: 's', label: 'Service orders', x: 78, y: 20, tone: 'green' },
          { id: 'c', label: 'Service canary', x: 78, y: 80, tone: 'pink' },
        ], edges: [
          { from: 'u', to: 'g', directed: true },
          { from: 'g', to: 'r', directed: true },
          { from: 'r', to: 's', label: '90%', directed: true },
          { from: 'r', to: 'c', label: '10%', directed: true },
        ] },
        { t: 'h3', text: 'Redirect plain HTTP to HTTPS' },
        { t: 'p', text: 'Visitors who type the bare name arrive on port 80. Give the Gateway a second listener named `http`, and attach a route to it that only redirects.' },
        { t: 'code', lang: 'yaml', title: 'http-redirect.yaml', code: `apiVersion: gateway.networking.k8s.io/v1
kind: HTTPRoute
metadata: { name: to-https, namespace: edge }
spec:
  parentRefs:
    - name: public
      sectionName: http
  hostnames: ["shop.example.com"]
  rules:
    - filters:
        - type: RequestRedirect
          requestRedirect: { scheme: https, statusCode: 301 }`, notes: [
          { line: 7, text: 'Attach to the port 80 listener only.' },
          { line: 11, text: 'A filter changes the request or response. This one answers with a redirect, so no backend is needed.' },
        ] },
        { t: 'h', text: 'Who may talk to whom' },
        { t: 'p', text: 'By default every pod can reach every other pod. A **NetworkPolicy** restricts that. Once a policy selects a pod for a direction, only what some policy allows gets through. The network plugin must enforce it; on a plugin that does not, your policy is silently ignored.' },
        { t: 'code', lang: 'yaml', title: 'Only the web tier may call orders', code: `apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: orders-ingress
  namespace: shop
spec:
  podSelector:
    matchLabels: { app: orders }
  policyTypes: [Ingress]
  ingress:
    - from:
        - podSelector:
            matchLabels: { app: web }
      ports:
        - port: 8080`,
          notes: [
            { line: 8, text: 'The pods being protected.' },
            { line: 9, text: 'Only incoming traffic is restricted here. Outgoing traffic is untouched.' },
            { line: 13, text: 'Allowed callers, from this same namespace.' },
            { line: 15, text: 'The pod port, not the Service port.' },
          ] },
        { t: 'hand', text: 'The day you add a policy for outgoing traffic, remember to allow DNS. Otherwise every call fails with "could not resolve host" and the real cause hides well.' },
        { t: 'quiz', q: 'Which object in Gateway API would an application team normally edit to send 5 percent of requests for their hostname to a new version?', options: ['HTTPRoute', 'GatewayClass', 'Gateway', 'NetworkPolicy'], answer: 0, why: 'HTTPRoute holds matching rules and weighted backends. Gateway defines listeners and certificates, and GatewayClass selects the implementation.' },
        { t: 'table', title: 'Routing problems: symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`could not resolve host`', 'Wrong name or namespace, or DNS blocked by egress policy', 'Use `name.namespace`; allow port 53'],
          ['Connection refused through the Service', '`targetPort` differs from the listening port', 'Match them'],
          ['Timeout', 'A NetworkPolicy drops the traffic', 'Check which policies select the pod'],
          ['Gateway answers 404', 'Hostname or path matches no route', 'Read the route `status` and the `Host` you send'],
          ['Route not accepted', 'The Gateway `allowedRoutes` excludes the namespace', 'Adjust the selector'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'On a practice cluster, create a deployment `web` from `nginx:alpine`, expose it with `kubectl expose deployment web --port=80`, and list its EndpointSlices. Then run `kubectl set selector service web app=nope` and list again. A correct result shows pod addresses first and none afterwards, with no error from Kubernetes.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'How does a request reach a pod from the internet?', a: 'DNS points at a cloud load balancer, which forwards to the gateway or ingress controller pods. They match hostname and path to a Service backend and send the request to one of its ready pod addresses.' },
          { q: 'Why prefer Gateway API over Ingress for new work?', a: 'It is more expressive without vendor annotations, supports weighting and header matching, separates the platform and application roles, and covers more protocols. Ingress is frozen.' },
          { q: 'A client inside the cluster cannot reach a Service. How do you narrow it down?', a: 'Resolve the name from a pod, check EndpointSlices, curl a pod IP directly, confirm targetPort matches the listening port and that the app listens on 0.0.0.0, then check NetworkPolicies.' },
        ] },
        { t: 'keypoints', items: [
          'A Service gives changing pods one stable name; only Ready pods receive traffic.',
          'Check EndpointSlices first when a Service misbehaves.',
          'Use Gateway API for new routing: GatewayClass, Gateway, HTTPRoute.',
          'The community ingress-nginx controller is retired.',
          'NetworkPolicy needs a plugin that enforces it, and egress rules must allow DNS.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 4
    {
      id: 'k8s-config-secrets-storage', title: 'Configuration, secrets and storage', minutes: 20, part: 'Part 2 · Kubernetes',
      summary: 'Feed settings into pods, handle secrets honestly, and keep data alive when pods and nodes disappear.',
      blocks: [
        { t: 'h', text: 'ConfigMaps: settings outside the image' },
        { t: 'p', text: 'A **ConfigMap** holds non-secret settings. A pod can receive them as environment variables or as files. The difference matters on the day you change a value.' },
        { t: 'table', title: 'Two ways to inject, two behaviours', head: ['Method', 'After you edit the ConfigMap', 'Good for'], rows: [
          ['Environment variables', 'Running pods keep the old value until recreated', 'Simple flags and addresses'],
          ['Mounted volume', 'Files update after a short delay; the app must reread them', 'Config files, certificates'],
          ['Volume with `subPath`', 'Never updates', 'Dropping one file into a full folder'],
        ] },
        { t: 'code', lang: 'yaml', title: 'config-and-secret.yaml', code: `apiVersion: v1
kind: ConfigMap
metadata:
  name: orders-config
  namespace: shop
data:
  LOG_LEVEL: "info"
  features.json: |
    { "newCheckout": false }
---
apiVersion: v1
kind: Pod
metadata:
  name: orders-demo
  namespace: shop
spec:
  containers:
    - name: app
      image: registry.example.com/orders:1.9.0
      env:
        - name: LOG_LEVEL
          valueFrom:
            configMapKeyRef: { name: orders-config, key: LOG_LEVEL }
      volumeMounts:
        - name: features
          mountPath: /etc/orders
          readOnly: true
        - name: db
          mountPath: /var/run/secrets/db
          readOnly: true
  volumes:
    - name: features
      configMap:
        name: orders-config
        items:
          - { key: features.json, path: features.json }
    - name: db
      secret:
        secretName: orders-db`,
          notes: [
            { line: 7, text: 'Values are strings. Quote numbers and words like true.' },
            { line: 8, text: 'The pipe keeps line breaks, so a whole file fits in one key.' },
            { line: 23, text: 'One key becomes one environment variable, fixed at container start.' },
            { line: 26, text: 'The keys listed under items appear as files in this folder.' },
            { line: 39, text: 'The Secret is mounted as files, which are less likely to leak into crash reports than environment variables.' },
          ] },
        { t: 'hand', text: 'Changing a ConfigMap does not restart anything. Run kubectl rollout restart, or let Helm add a checksum annotation so the pods roll by themselves.' },
        { t: 'analogy', title: 'Notice board, sealed envelope, storage unit', text: 'A ConfigMap is a notice board the pod can read. A Secret is an envelope: it hides nothing from someone allowed to open it. A PersistentVolume is a rented storage unit that stays when you move out of the flat.' },
        { t: 'diagram', kind: 'flow', title: 'How a value reaches your code', steps: [
          { label: 'ConfigMap in the API', tone: 'violet' },
          { label: 'kubelet fetches it', sub: 'for pods on its node', tone: 'cyan' },
          { label: 'env var', sub: 'copied once at start', tone: 'amber' },
          { label: 'mounted file', sub: 'refreshed later', tone: 'green' },
          { label: 'your app reads it', tone: 'pink' },
        ] },
        { t: 'code', lang: 'bash', title: 'Change a value and make pods see it', code: `kubectl patch configmap orders-config -n shop --type merge -p '{"data":{"LOG_LEVEL":"debug"}}'
kubectl exec -n shop deploy/orders -- printenv LOG_LEVEL
kubectl rollout restart -n shop deployment/orders
kubectl rollout status -n shop deployment/orders
kubectl exec -n shop deploy/orders -- printenv LOG_LEVEL`, output: `configmap/orders-config patched
info
deployment.apps/orders restarted
deployment "orders" successfully rolled out
debug`, notes: [
          { line: 1, text: 'Edit one key.' },
          { line: 2, text: 'Assumes the Deployment uses this ConfigMap for LOG_LEVEL.' },
          { line: 3, text: 'Replaces the pods, which read the value anew.' },
        ] },
        { t: 'h', text: 'Secrets are not encryption' },
        { t: 'p', text: 'A **Secret** looks like a ConfigMap with values in base64. Base64 is an encoding anyone can reverse. Protection comes from other things: access rules, encryption of etcd at rest, and keeping the plain value out of Git.' },
        { t: 'callout', kind: 'warn', title: 'Anyone who can create a pod can read secrets', text: 'In a namespace, a user allowed to create pods can mount any Secret there and print it. Treat that permission as access to the secrets.' },
        { t: 'diagram', kind: 'flow', title: 'The External Secrets pattern', direction: 'row', caption: 'Git holds only the pointer. The value lives in a secret manager with its own audit log.', steps: [
          { label: 'Secret manager', sub: 'AWS, GCP, Azure, Vault', tone: 'amber' },
          { label: 'External Secrets Operator', sub: 'reads using workload identity', tone: 'violet' },
          { label: 'Kubernetes Secret', sub: 'created and refreshed', tone: 'cyan' },
          { label: 'Pod', sub: 'mounts it', tone: 'green' },
        ] },
        { t: 'code', lang: 'yaml', title: 'externalsecret.yaml (safe to commit)', code: `apiVersion: external-secrets.io/v1
kind: ExternalSecret
metadata:
  name: orders-db
  namespace: shop
spec:
  refreshInterval: 1h
  secretStoreRef:
    kind: ClusterSecretStore
    name: company-secrets
  target:
    name: orders-db
  data:
    - secretKey: password
      remoteRef:
        key: shop/orders/db
        property: password`,
          notes: [
            { line: 1, text: 'This is a custom resource from the External Secrets Operator, which you install separately.' },
            { line: 7, text: 'How often to copy changes, so rotation in the manager flows through.' },
            { line: 10, text: 'A store configured once by the platform team, with the provider and how to authenticate.' },
            { line: 12, text: 'The ordinary Kubernetes Secret that gets created.' },
            { line: 16, text: 'Where the value lives in the secret manager. No secret value appears in this file.' },
          ] },
        { t: 'quiz', q: 'A teammate says a password is safe in Git because it sits in a Kubernetes Secret manifest as base64. What is correct?', options: ['It is safe if the repository is private', 'Kubernetes decrypts it only inside the cluster', 'It is safe once etcd encryption is turned on', 'Base64 is reversible, so the password is effectively exposed to anyone who can read the file'], answer: 3, why: 'Base64 is encoding, not encryption. etcd encryption protects the stored copy in the cluster, not the file in Git.' },
        { t: 'code', lang: 'bash', title: 'Prove that base64 hides nothing', code: `echo -n 's3cret-pass' | base64
echo 'czNjcmV0LXBhc3M=' | base64 --decode`, output: `czNjcmV0LXBhc3M=
s3cret-pass`, notes: [{ line: 1, text: 'This is what appears in a Secret manifest.' }, { line: 2, text: 'Anyone can reverse it with no key.' }] },
        { t: 'callout', kind: 'info', title: 'Immutable config', text: 'Adding `immutable: true` to a ConfigMap or Secret forbids edits. To change a value you create a new object with a new name, such as `orders-config-v2`, and point the Deployment at it. The change then rolls out and rolls back like code.' },
        { t: 'h', text: 'Storage that outlives pods' },
        { t: 'p', text: 'A container filesystem vanishes with the container. To keep data you request it with a **PersistentVolumeClaim** (PVC). A **StorageClass** says which kind of disk to create, and a **PersistentVolume** is the disk that satisfies the claim.' },
        { t: 'diagram', kind: 'flow', title: 'Dynamic provisioning', direction: 'row', steps: [
          { label: 'Pod', sub: 'names a claim', tone: 'green' },
          { label: 'PVC', sub: '20Gi, ReadWriteOnce', tone: 'cyan' },
          { label: 'StorageClass', sub: 'which driver and disk type', tone: 'violet' },
          { label: 'PersistentVolume', sub: 'a real cloud disk', tone: 'amber' },
        ], edges: ['uses', 'asks', 'creates'] },
        { t: 'code', lang: 'yaml', title: 'A StatefulSet with one disk per member', code: `apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: queue
spec:
  serviceName: queue-headless
  replicas: 3
  selector:
    matchLabels: { app: queue }
  template:
    metadata:
      labels: { app: queue }
    spec:
      containers:
        - name: broker
          image: registry.example.com/broker:3.4.1
          volumeMounts:
            - name: data
              mountPath: /var/lib/broker
  volumeClaimTemplates:
    - metadata:
        name: data
      spec:
        accessModes: [ReadWriteOnce]
        storageClassName: fast-ssd
        resources:
          requests:
            storage: 20Gi`,
          notes: [
            { line: 6, text: 'A headless Service you create separately. It gives each pod its own DNS name, such as queue-0.queue-headless.' },
            { line: 20, text: 'Each replica gets its own claim: data-queue-0, data-queue-1 and so on.' },
            { line: 24, text: 'ReadWriteOnce means mountable by one node at a time, not one pod.' },
            { line: 25, text: 'The class decides disk type, zone behaviour and what happens on deletion.' },
          ] },
        { t: 'table', title: 'Storage settings that cause surprises', head: ['Setting', 'Meaning', 'Trap'], rows: [
          ['`ReadWriteOnce`', 'One node can mount it', 'A second pod on another node gets stuck'],
          ['`ReadWriteMany`', 'Many nodes can mount it', 'Needs a shared filesystem, not a plain block disk'],
          ['`reclaimPolicy: Delete`', 'Disk is destroyed with the claim', 'The usual default for cloud classes'],
          ['`volumeBindingMode: WaitForFirstConsumer`', 'Create the disk where the pod is scheduled', 'Without it the disk may land in the wrong zone'],
          ['`allowVolumeExpansion: true`', 'Claims may grow', 'They cannot shrink'],
        ] },
        { t: 'hand', text: 'A volume is not a backup. Delete the claim, corrupt a table or lose the zone, and the data goes with it. Take backups elsewhere and practise restoring.' },
        { t: 'callout', kind: 'tip', title: 'Do you even need state in the cluster?', text: 'A managed database is often the better choice for a small team. Run stateful systems in Kubernetes when you have a good operator and people who can handle failover.' },
        { t: 'quiz', q: 'You edit a ConfigMap that a Deployment consumes only through environment variables. What happens to the running pods?', options: ['They restart automatically', 'They keep the old values until the pods are recreated', 'The new values appear after about a minute', 'The Deployment is rolled back'], answer: 1, why: 'Environment variables are fixed when the container starts. Trigger a rollout to create new pods.' },
        { t: 'h3', text: 'Walkthrough: pod queue-1 dies' },
        { t: 'diagram', kind: 'seq', title: 'The disk follows the name', actors: ['StatefulSet', 'queue-1', 'claim data-queue-1', 'disk'], messages: [
          { from: 1, to: 3, text: 'writing' },
          { from: 1, to: 1, text: 'pod is deleted' },
          { from: 0, to: 1, text: 'create a new pod, same name queue-1' },
          { from: 1, to: 2, text: 'use claim data-queue-1' },
          { from: 2, to: 3, text: 'attach the same disk' },
          { from: 3, to: 1, text: 'data is still there', dashed: true },
        ] },
        { t: 'table', title: 'Config and storage problems', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`CreateContainerConfigError`', 'A referenced ConfigMap, Secret or key is missing', 'Create it in the same namespace'],
          ['PVC stays `Pending`', 'No matching StorageClass, or it waits for a pod', '`kubectl describe pvc`'],
          ['`Multi-Attach error`', 'A ReadWriteOnce disk is still attached to another node', 'Wait for detach or recover the old node'],
          ['The app cannot write to the volume', 'Container user does not own the files', 'Set `securityContext.fsGroup`'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Create a ConfigMap with `kubectl create configmap demo --from-literal=COLOR=blue` and view it with `kubectl get configmap demo -o yaml`, then do the same with `kubectl create secret generic demo-s --from-literal=PASS=blue`. A correct result shows `COLOR: blue` in plain text and `PASS: Ymx1ZQ==`, which decodes straight back to `blue`.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'How would you manage secrets for a Kubernetes application?', a: 'Keep values in a cloud secret manager or Vault, sync them with an operator using workload identity, restrict access with RBAC, enable encryption at rest, never commit plain values, and plan rotation.' },
          { q: 'Explain PV, PVC and StorageClass.', a: 'The claim is the request from the application, the class describes how to provision, and the persistent volume is the actual storage bound to the claim. This lets applications stay unaware of the cloud disk details.' },
          { q: 'A pod is Pending with a volume that cannot attach after a node failure. Why?', a: 'A ReadWriteOnce disk may still be attached to the failed node, or it lives in a zone where no schedulable node exists. Check events, the volume attachment and node zones.' },
        ] },
        { t: 'keypoints', items: [
          'Environment variables need a restart; mounted files update, except with subPath.',
          'Secrets are encoded, not encrypted. Protect them with access control and a secret manager.',
          'PVC requests storage, StorageClass provisions it, PV is the result.',
          'StatefulSets give each member its own claim.',
          'Persistence is not backup.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 5
    {
      id: 'k8s-resources-probes-scaling', title: 'Resources, probes and autoscaling', minutes: 21, part: 'Part 2 · Kubernetes',
      summary: 'Tell the scheduler what you need, tell Kubernetes when you are healthy, and scale on the right signal.',
      blocks: [
        { t: 'h', text: 'Requests and limits' },
        { t: 'p', text: 'A **request** is what a container is guaranteed, and the scheduler uses it to choose a node. A **limit** is the ceiling the node enforces while it runs. CPU and memory behave very differently at that ceiling.' },
        { t: 'compare', left: { title: 'CPU over the limit', tone: 'neutral', items: ['The container is throttled (slowed)', 'Nothing restarts', 'Symptom: latency rises while the app looks alive', 'Unit: `500m` is half a core'] }, right: { title: 'Memory over the limit', tone: 'bad', items: ['The process is killed', 'Status shows `OOMKilled`, exit code 137', 'The container restarts, maybe again and again', 'Unit: `512Mi` is mebibytes'] } },
        { t: 'table', title: 'Quality of service decides who is evicted first', head: ['Class', 'How you get it', 'Under node memory pressure'], rows: [
          ['`Guaranteed`', 'Every container has CPU and memory limits equal to requests', 'Evicted last'],
          ['`Burstable`', 'Some request or limit is set', 'In between, especially if using more than requested'],
          ['`BestEffort`', 'Nothing is set', 'Evicted first'],
        ] },
        { t: 'hand', text: 'Common starting point: set memory request equal to limit, set a CPU request from real usage, and be cautious with CPU limits. Then measure and adjust.' },
        { t: 'analogy', title: 'Booking tables in a restaurant', text: 'A request is a reservation: the seats are held for you whether or not you fill them, and the host will not book beyond the room. A limit is the most food your table is allowed. Asking for more CPU means waiting for your plate. Taking more memory means being shown the door.' },
        { t: 'h3', text: 'Walkthrough: will this pod fit?' },
        { t: 'p', text: 'A node can give pods 2000m CPU and 4000Mi memory. The scheduler adds up **requests**, not live usage.' },
        { t: 'table', title: 'Scheduling pods that each request 500m and 384Mi', head: ['Pods placed', 'CPU requested', 'Memory requested', 'Next one fits?'], rows: [['2', '1000m', '768Mi', 'Yes'], ['3', '1500m', '1152Mi', 'Yes'], ['4', '2000m', '1536Mi', 'No: CPU is fully reserved']] },
        { t: 'p', text: 'The fifth pod stays `Pending` even if the four are idle and the node shows 5 percent CPU use. Requests set far above real usage waste whole nodes.' },
        { t: 'h3', text: 'Limits for a whole namespace' },
        { t: 'table', title: 'Two guard objects', head: ['Object', 'Does', 'Stops'], rows: [
          ['`LimitRange`', 'Gives containers default and maximum requests and limits', 'Pods with nothing set, or absurdly large ones'],
          ['`ResourceQuota`', 'Caps the total for the namespace', 'One team using the whole cluster'],
        ] },
        { t: 'code', lang: 'yaml', title: 'quota.yaml', code: `apiVersion: v1
kind: ResourceQuota
metadata: { name: shop-quota, namespace: shop }
spec:
  hard:
    requests.cpu: "4"
    requests.memory: 8Gi
    pods: "30"`, notes: [
          { line: 6, text: 'All pods together may request at most 4 cores.' },
          { line: 8, text: 'A new pod over any total is refused at creation. For a Deployment, look at the ReplicaSet events.' },
        ] },
        { t: 'h', text: 'Three probes, three questions' },
        { t: 'table', title: 'What failing each probe does', head: ['Probe', 'Question', 'On failure'], rows: [
          ['`startupProbe`', 'Has it finished starting?', 'Restart the container. The other probes wait until it passes'],
          ['`readinessProbe`', 'Can it serve traffic now?', 'Removed from Service endpoints, not restarted'],
          ['`livenessProbe`', 'Is it stuck beyond recovery?', 'Container is restarted'],
        ] },
        { t: 'code', lang: 'yaml', title: 'Container section of a Deployment pod template', code: `containers:
  - name: app
    image: registry.example.com/orders:1.9.0
    resources:
      requests: { cpu: 250m, memory: 384Mi }
      limits: { memory: 384Mi }
    startupProbe:
      httpGet: { path: /healthz, port: 8080 }
      periodSeconds: 5
      failureThreshold: 30
    readinessProbe:
      httpGet: { path: /readyz, port: 8080 }
      periodSeconds: 5
    livenessProbe:
      httpGet: { path: /healthz, port: 8080 }
      periodSeconds: 10
      failureThreshold: 3
    lifecycle:
      preStop:
        sleep: { seconds: 5 }`,
          notes: [
            { line: 5, text: 'The scheduler reserves this much. Requests, not actual usage, decide whether a node is full.' },
            { line: 6, text: 'No CPU limit here, so spare CPU can be used during a burst.' },
            { line: 10, text: '30 tries at 5 seconds gives a slow application up to 150 seconds to start.' },
            { line: 12, text: 'A separate readiness path may check that the app can accept work.' },
            { line: 15, text: 'Keep liveness shallow. It should fail only when restarting would help.' },
            { line: 20, text: 'A short pause before SIGTERM gives routing time to stop sending requests to this pod.' },
          ] },
        { t: 'callout', kind: 'mistake', title: 'The liveness probe that causes outages', text: 'If liveness checks the database and the database slows down, Kubernetes restarts every healthy application pod at once. A small problem becomes a total one. Liveness checks the process itself only.' },
        { t: 'quiz', q: 'A database your API depends on is briefly unreachable. Which probe, if it checks the database, would restart all your API pods?', options: ['The readiness probe', 'The startup probe, even after it has passed', 'None, probes never restart containers', 'The liveness probe'], answer: 3, why: 'A failed liveness probe restarts the container. Readiness only removes it from endpoints, and the startup probe stops running after it succeeds.' },
        { t: 'diagram', kind: 'seq', title: 'A slow start, protected', actors: ['kubelet', 'app'], messages: [
          { from: 0, to: 1, text: 'startup probe' },
          { from: 1, to: 0, text: 'not yet (loading data)', dashed: true },
          { from: 0, to: 1, text: 'startup probe again' },
          { from: 1, to: 0, text: '200: started', dashed: true },
          { from: 0, to: 1, text: 'readiness probe' },
          { from: 1, to: 0, text: '200: add me to the Service', dashed: true },
          { from: 0, to: 1, text: 'liveness probe, every 10 seconds' },
          { from: 1, to: 0, text: '200', dashed: true },
        ] },
        { t: 'h', text: 'Horizontal Pod Autoscaler' },
        { t: 'p', text: 'The **HPA** changes the number of replicas to keep a metric near a target. For CPU, the target is a percentage of the **request**, so without requests it cannot work. It reads resource metrics from **metrics-server**.' },
        { t: 'p', text: 'The core formula is simple: desired replicas = current replicas multiplied by (current value divided by target value), rounded up. With 4 pods at 90 percent and a target of 60, you get 6.' },
        { t: 'code', lang: 'yaml', title: 'hpa.yaml', code: `apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: orders
  namespace: shop
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: orders
  minReplicas: 3
  maxReplicas: 20
  metrics:
    - type: Resource
      resource:
        name: cpu
        target: { type: Utilization, averageUtilization: 60 }
  behavior:
    scaleDown:
      stabilizationWindowSeconds: 300
---
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: orders
  namespace: shop
spec:
  maxUnavailable: 1
  selector:
    matchLabels: { app: orders }`,
          notes: [
            { line: 11, text: 'Never below three, so one zone or node failure still leaves capacity.' },
            { line: 12, text: 'A ceiling that protects your bill and your database connection limit.' },
            { line: 17, text: '60 percent of the requested CPU, leaving headroom while new pods start.' },
            { line: 20, text: 'Wait five minutes before shrinking, to avoid flapping up and down.' },
            { line: 28, text: 'During planned work such as node upgrades, at most one pod may be taken down. It cannot prevent crashes.' },
          ] },
        { t: 'hand', text: 'When an HPA manages a Deployment, remove replicas from the manifest. Otherwise each apply resets the count and fights the autoscaler.' },
        { t: 'h', text: 'Scaling is a stack' },
        { t: 'diagram', kind: 'flow', title: 'What happens in a traffic spike', direction: 'col', steps: [
          { label: 'Load rises', sub: 'requests per second climb', tone: 'amber' },
          { label: 'HPA adds replicas', sub: 'from a metric', tone: 'violet' },
          { label: 'Some pods are Pending', sub: 'no node has room for their requests', tone: 'red' },
          { label: 'Node autoscaler adds nodes', sub: 'Cluster Autoscaler or Karpenter', tone: 'cyan' },
          { label: 'Pods become Ready', sub: 'traffic spreads out', tone: 'green' },
        ] },
        { t: 'table', title: 'Which autoscaler for what', head: ['Tool', 'Changes', 'Reach for it when'], rows: [
          ['HPA', 'Number of pods', 'Stateless services with a clear load signal'],
          ['Vertical Pod Autoscaler', 'Requests and limits of pods', 'Right-sizing; use `Off` mode just to get advice'],
          ['KEDA', 'Pods based on events, including down to zero', 'Queue length, stream lag, schedules'],
          ['Cluster Autoscaler or Karpenter', 'Number and type of nodes', 'Pods are Pending for lack of room'],
        ] },
        { t: 'p', text: 'Recent versions can also resize CPU and memory of a running pod **in place**, without always recreating it. It is stable from Kubernetes 1.35. Whether the application notices extra memory depends on the runtime, so test it.' },
        { t: 'callout', kind: 'tip', title: 'Scale on what users feel', text: 'CPU is a fine start. For queue workers use queue depth, and for I/O heavy APIs use requests per pod. Custom and external metrics need an adapter or KEDA.' },
        { t: 'quiz', q: 'An HPA targets 50 percent CPU. Four pods currently average 100 percent of their request. How many replicas does it aim for, assuming the maximum allows it?', options: ['5', '8', '6', '16'], answer: 1, why: 'Desired replicas = ceil(4 x 100 / 50) = 8.' },
        { t: 'table', title: 'Resource problems: symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`OOMKilled`', 'Limit below real need, or a leak', 'Measure, raise the limit, fix growth'],
          ['Slow but never restarts', 'CPU throttling', 'Raise or remove the CPU limit'],
          ['HPA target `<unknown>`', 'No metrics-server or no CPU request', 'Install it; set requests'],
          ['Restart loop on start-up', 'Liveness fires before the app is ready', 'Add a startup probe'],
          ['Node drain hangs', 'PodDisruptionBudget allows no disruption', 'Run more replicas than the budget requires'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Work out the HPA result for: 5 replicas, average 30 percent, target 60, `minReplicas: 3`. A correct answer: 5 x 30 / 60 = 2.5, rounded up to 3, which also equals the minimum, and the change happens only after the scale-down window of 300 seconds.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What is the difference between requests and limits?', a: 'Requests are reserved and used for scheduling and HPA percentages. Limits are enforced at runtime: CPU is throttled and memory overuse gets the process killed.' },
          { q: 'Your pod shows OOMKilled repeatedly. What do you do?', a: 'Confirm with describe and previous logs, look at memory over time, decide between a leak and a limit that is simply too small, check runtime settings such as the heap size, then fix the code or raise the limit with evidence.' },
          { q: 'The HPA shows unknown for its target. Why?', a: 'Usually metrics-server is missing or unhealthy, or the containers have no CPU request, or a custom metrics adapter is not serving the metric. kubectl describe hpa shows the reason in its conditions.' },
          { q: 'How do you get zero-downtime deploys?', a: 'More than one replica, a correct readiness probe, maxUnavailable zero, handling SIGTERM and draining in-flight requests, a short preStop pause, and backward compatible database changes.' },
        ] },
        { t: 'keypoints', items: [
          'Requests drive scheduling; limits throttle CPU and kill on memory.',
          'Readiness controls traffic, liveness restarts, startup protects slow boots.',
          'Never put dependencies in a liveness probe.',
          'HPA needs requests and a metrics source; nodes scale separately.',
          'A PodDisruptionBudget guards planned disruption only.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 6
    {
      id: 'helm-and-debugging', title: 'Helm and debugging a cluster', minutes: 21, part: 'Part 2 · Kubernetes',
      summary: 'Package your manifests once, release them to many environments, and find out why a pod is unhappy.',
      blocks: [
        { t: 'h', text: 'Why Helm' },
        { t: 'p', text: 'One application is a Deployment, Service, route, config, autoscaler and more. Copy that for three environments and the copies drift. **Helm** packages the files as a **chart**, fills them with **values**, and records each install as a **release** with numbered revisions.' },
        { t: 'diagram', kind: 'tree', title: 'A chart on disk', root: { label: 'orders-chart/', tone: 'violet', children: [
          { label: 'Chart.yaml', sub: 'name, chart version, app version' },
          { label: 'values.yaml', sub: 'safe defaults', tone: 'amber' },
          { label: 'templates/', sub: 'manifests with placeholders', tone: 'cyan', children: [
            { label: 'deployment.yaml' },
            { label: 'service.yaml' },
            { label: '_helpers.tpl', sub: 'shared snippets' },
          ] },
          { label: 'charts/', sub: 'dependencies' },
        ] } },
        { t: 'code', lang: 'yaml', title: 'templates/deployment.yaml (part)', code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: {{ .Release.Name }}
spec:
  {{- if not .Values.autoscaling.enabled }}
  replicas: {{ .Values.replicaCount }}
  {{- end }}
  selector:
    matchLabels: { app: {{ .Release.Name }} }
  template:
    metadata:
      labels: { app: {{ .Release.Name }} }
      annotations:
        checksum/config: {{ include (print $.Template.BasePath "/configmap.yaml") . | sha256sum }}
    spec:
      containers:
        - name: app
          image: "{{ .Values.image.repository }}:{{ .Values.image.tag | default .Chart.AppVersion }}"
          resources: {{- toYaml .Values.resources | nindent 12 }}`,
          notes: [
            { line: 4, text: 'Double braces are Go templates. The release name lets the same chart be installed twice.' },
            { line: 6, text: 'The leading dash trims the blank line. Replicas are omitted when an autoscaler owns the count.' },
            { line: 15, text: 'A hash of the rendered ConfigMap. When config changes, the pod template changes, so a rollout happens.' },
            { line: 19, text: 'If no tag is given, fall back to the app version in Chart.yaml.' },
            { line: 20, text: 'Copy a whole YAML block from values and indent it correctly. Indentation is the usual source of template bugs.' },
          ] },
        { t: 'code', lang: 'bash', title: 'Release it', code: `helm lint ./orders-chart
helm template orders ./orders-chart -f values-prod.yaml
helm upgrade --install orders ./orders-chart -n shop --create-namespace -f values-prod.yaml --set image.tag=1.9.0 --rollback-on-failure --timeout 5m
helm history orders -n shop
helm rollback orders 6 -n shop`,
          notes: [
            { line: 2, text: 'Render locally and read the YAML before the cluster ever sees it.' },
            { line: 3, text: 'Install if new, upgrade if present. In Helm 4, --rollback-on-failure is the new name for --atomic: it waits, and undoes a failed upgrade.' },
            { line: 4, text: 'Every revision with its status.' },
            { line: 5, text: 'Go back to revision 6. This creates a new revision with the old manifests. It does not undo database changes.' },
          ] },
        { t: 'callout', kind: 'info', title: 'Helm 3 or Helm 4', text: 'Helm 4 arrived in November 2025 and applies new releases with server-side apply. Helm 3 now gets security fixes only, until February 2027. Existing charts generally work, but check renamed flags and post-renderer plugins in your pipeline.' },
        { t: 'hand', text: 'Do not template everything. A values file with 300 knobs is harder to understand than the YAML it replaced. Add a knob when a second environment truly needs it.' },
        { t: 'table', title: 'Helm and Kustomize', head: ['', 'Helm', 'Kustomize (built into kubectl)'], rows: [
          ['Method', 'Templates filled with values', 'Plain YAML plus overlays that patch it'],
          ['Versioned releases', 'Yes, with history and rollback', 'No, rely on Git'],
          ['Best at', 'Shipping software for others to install', 'Small differences between your own environments'],
          ['Apply with', '`helm upgrade --install`', '`kubectl apply -k overlays/prod`'],
        ] },
        { t: 'quiz', q: 'What does helm rollback restore?', options: ['The database to its earlier contents', 'The Git repository to an earlier commit', 'The Kubernetes objects recorded in an earlier release revision', 'The cluster to an earlier Kubernetes version'], answer: 2, why: 'Helm stores the manifests of each revision. Data, external resources and Git history are outside its control.' },
        { t: 'analogy', title: 'A form letter and a doctor', text: 'A chart is a form letter with blanks; the values file fills them in, and a release is the copy you actually posted, kept on file. Debugging is a doctor visit: look at the patient (`get`), read the history (`describe`), then listen to them (`logs`).' },
        { t: 'h3', text: 'From template to cluster' },
        { t: 'diagram', kind: 'flow', title: 'What helm upgrade does', steps: [
          { label: 'merge values', sub: 'defaults, then -f, then --set', tone: 'violet' },
          { label: 'render templates', sub: 'plain YAML', tone: 'cyan' },
          { label: 'send to the API server', tone: 'amber' },
          { label: 'wait for readiness', sub: 'when asked', tone: 'green' },
          { label: 'record a revision', sub: 'stored in the cluster', tone: 'pink' },
        ] },
        { t: 'code', lang: 'yaml', title: 'values.yaml and an override', code: `# values.yaml
replicaCount: 2
autoscaling: { enabled: false }
image: { repository: registry.example.com/orders, tag: "" }
resources:
  requests: { cpu: 100m, memory: 128Mi }

# values-prod.yaml
replicaCount: 3`, notes: [
          { line: 2, text: 'The default used everywhere unless overridden.' },
          { line: 4, text: 'An empty tag means "use appVersion from Chart.yaml".' },
          { line: 9, text: 'Production changes only what differs.' },
        ] },
        { t: 'table', title: 'Walkthrough: what gets rendered', head: ['Placeholder', 'Source that wins', 'Result'], rows: [
          ['`.Release.Name`', 'The name in the helm command', '`orders`'],
          ['`.Values.replicaCount`', '`values-prod.yaml`', '`3`'],
          ['`.Values.image.tag`', '`--set image.tag=1.9.0`', '`registry.example.com/orders:1.9.0`'],
          ['`.Values.resources`', '`values.yaml`', 'The requests block, indented 12 spaces'],
        ] },
        { t: 'diagram', kind: 'cells', title: 'Release revisions', caption: 'A rollback adds a new revision; history is never rewritten.', rows: [
          { label: 'revision', cells: ['1', '2', '3', '4'], highlight: [3] },
          { label: 'what', cells: ['install', 'upgrade 1.9.0', 'bad upgrade', 'rollback to 2'] },
          { label: 'status', cells: ['superseded', 'superseded', 'failed', 'deployed'] },
        ] },
        { t: 'h', text: 'Debugging: follow the states' },
        { t: 'p', text: 'Do not guess. The pod status tells you which stage failed, and each stage has its own evidence.' },
        { t: 'diagram', kind: 'flow', title: 'Where a pod can get stuck', direction: 'col', steps: [
          { label: 'Pending', sub: 'not scheduled: read events', tone: 'amber' },
          { label: 'ContainerCreating', sub: 'volumes, secrets, pod network', tone: 'amber' },
          { label: 'ImagePullBackOff', sub: 'name, tag or registry credentials', tone: 'red' },
          { label: 'CrashLoopBackOff', sub: 'starts, then exits: read previous logs', tone: 'red' },
          { label: 'Running, not Ready', sub: 'readiness probe failing', tone: 'amber' },
          { label: 'Ready', sub: 'now check Service and route', tone: 'green' },
        ] },
        { t: 'code', lang: 'bash', title: 'The first five commands', code: `kubectl get pods -n shop -o wide
kubectl describe pod orders-7d9f8-x2k4q -n shop
kubectl logs orders-7d9f8-x2k4q -n shop -c app --previous
kubectl get events -n shop --sort-by=.lastTimestamp
kubectl debug -it orders-7d9f8-x2k4q -n shop --image=busybox:1.37 --target=app`,
          notes: [
            { line: 1, text: 'State, restart count and which node. All broken pods on one node points at the node.' },
            { line: 2, text: 'Read the Events at the bottom and the Last State block with its exit code.' },
            { line: 3, text: 'The logs of the crashed container, not the fresh one that just started.' },
            { line: 4, text: 'A timeline across objects. Events expire, usually after about an hour.' },
            { line: 5, text: 'Adds a temporary ephemeral container with tools, useful when your image has no shell.' },
          ] },
        { t: 'table', title: 'Symptom to first suspect', head: ['You see', 'First suspect'], rows: [
          ['`Insufficient cpu` in events', 'Requests larger than any free node, or autoscaler at its limit'],
          ['`had untolerated taint`', 'Node reserved or unhealthy'],
          ['Exit code `1`', 'Application error: bad config or missing dependency'],
          ['Exit code `137`', 'SIGKILL: often OOMKilled, check the reason'],
          ['Exit code `143`', 'SIGTERM: something asked it to stop'],
          ['`CreateContainerConfigError`', 'A referenced Secret or ConfigMap key is missing'],
          ['`exec format error`', 'Image built for a different CPU architecture'],
        ] },
        { t: 'hand', text: 'Restart count climbing with clean logs? Look at describe. A failing liveness probe or an out of memory kill leaves nothing in the application log.' },
        { t: 'h3', text: 'Walkthrough: one crashing pod' },
        { t: 'code', lang: 'bash', title: 'Read the evidence in order', code: `kubectl get pods -n shop
kubectl logs orders-7d9f8-x2k4q -n shop --previous`, output: `NAME                 READY   STATUS             RESTARTS     AGE
orders-7d9f8-x2k4q   0/1     CrashLoopBackOff   5 (40s ago)  4m

Error: required setting DATABASE_URL is missing` },
        { t: 'p', text: '`0/1` says the one container is not ready. Five restarts in four minutes says it dies quickly. The previous log names the cause, so the fix is in the config or Secret, not in the cluster. Kubernetes waits longer between each restart (the back-off), which is why a fixed pod can take a few minutes to try again unless you roll it.' },
        { t: 'h', text: 'Permissions problems' },
        { t: 'p', text: '**RBAC** (role based access control) decides who may do which verb on which resource. A `Role` lists permissions inside a namespace and a `RoleBinding` grants it to a user, group or **ServiceAccount**, the identity of a pod. Cluster-wide versions are `ClusterRole` and `ClusterRoleBinding`.' },
        { t: 'code', lang: 'bash', title: 'Ask the cluster', code: `kubectl auth can-i list secrets -n shop --as=system:serviceaccount:shop:orders
kubectl auth can-i --list -n shop
kubectl rollout undo deployment/orders -n shop`,
          notes: [
            { line: 1, text: 'Answers yes or no for another identity. Ideal when an app reports forbidden.' },
            { line: 2, text: 'Everything your current identity may do in this namespace.' },
            { line: 3, text: 'The quick way back for a Deployment you manage by hand. With Helm or GitOps, revert there instead.' },
          ] },
        { t: 'quiz', q: 'A pod is in CrashLoopBackOff. Which command most directly shows why the last attempt died?', options: ['kubectl logs POD --previous', 'kubectl get nodes', 'kubectl scale deployment orders --replicas=0', 'kubectl get service'], answer: 0, why: 'The previous flag shows output from the container instance that crashed. Combine it with describe for the exit code and reason.' },
        { t: 'code', lang: 'yaml', title: 'A Role and its binding', code: `apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata: { name: read-config, namespace: shop }
rules:
  - apiGroups: [""]
    resources: ["configmaps"]
    verbs: ["get", "list"]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata: { name: orders-read-config, namespace: shop }
subjects:
  - kind: ServiceAccount
    name: orders
    namespace: shop
roleRef:
  apiGroup: rbac.authorization.k8s.io
  kind: Role
  name: read-config`, notes: [
          { line: 5, text: 'The empty group means the core API.' },
          { line: 7, text: 'Only reading. No create or delete.' },
          { line: 13, text: 'Who receives the permission.' },
          { line: 17, text: 'Which Role they receive.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write a chart with `helm create demo`, then run `helm template demo ./demo --set replicaCount=4`. A correct result is rendered YAML on screen containing a Deployment with `replicas: 4`, and nothing installed in any cluster.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'A pod is stuck in Pending. How do you investigate?', a: 'Describe the pod and read scheduler events. Check requests against node capacity, taints and tolerations, selectors and affinity, unbound volume claims and their zone, and namespace quota. Check whether the node autoscaler can add a node.' },
          { q: 'What is the difference between a chart version and an app version?', a: 'The chart version tracks changes to the packaging. The app version records which application release the chart deploys by default. Either can change without the other.' },
          { q: 'How do you debug a container that has no shell?', a: 'Use kubectl debug to attach an ephemeral container with tools, targeting the application container to share its process namespace, or create a copy of the pod with a debug image. Access to do this should be restricted.' },
        ] },
        { t: 'keypoints', items: [
          'Helm turns templates plus values into versioned releases.',
          'Render with `helm template` before applying.',
          'Read the pod state first, then describe, previous logs and events.',
          'Exit 137 often means out of memory, but confirm the reason.',
          '`kubectl auth can-i` settles permission arguments.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 7
    {
      id: 'terraform-basics', title: 'Terraform basics', minutes: 20, part: 'Part 3 · Infrastructure as code',
      summary: 'Describe cloud resources in text, preview every change, and let the tool work out the order.',
      blocks: [
        { t: 'h', text: 'Infrastructure as code' },
        { t: 'p', text: 'Clicking through a cloud console works once. Next month nobody remembers which box was ticked, and the staging copy behaves differently. **Infrastructure as code** puts the desired resources in files that are reviewed, versioned and applied the same way each time.' },
        { t: 'p', text: '**Terraform** is the most widely asked-about tool. You write **HCL** (HashiCorp Configuration Language), and **providers** translate it into API calls for AWS, Azure, Google Cloud, Kubernetes and many more. **OpenTofu** is an open source fork with very similar syntax, so the concepts carry over.' },
        { t: 'diagram', kind: 'flow', title: 'The core workflow', direction: 'row', steps: [
          { label: 'write', sub: '.tf files', tone: 'gray' },
          { label: 'init', sub: 'download providers', tone: 'violet' },
          { label: 'plan', sub: 'preview the difference', tone: 'amber' },
          { label: 'apply', sub: 'make it so', tone: 'green' },
          { label: 'destroy', sub: 'only on purpose', tone: 'red' },
        ] },
        { t: 'code', lang: 'hcl', title: 'main.tf', code: `terraform {
  required_version = "~> 1.15"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }
}

provider "aws" {
  region = var.region
  default_tags {
    tags = { Project = "shop", Environment = var.environment, ManagedBy = "terraform" }
  }
}

data "aws_caller_identity" "current" {}

resource "aws_s3_bucket" "invoices" {
  bucket = "shop-invoices-\${var.environment}-\${data.aws_caller_identity.current.account_id}"
}

resource "aws_s3_bucket_public_access_block" "invoices" {
  bucket                  = aws_s3_bucket.invoices.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}`,
          notes: [
            { line: 2, text: 'Allows 1.15 and later 1.x releases, so everyone runs a compatible tool.' },
            { line: 6, text: 'Any 6.x provider. A major upgrade becomes a deliberate change.' },
            { line: 13, text: 'Tags added to every resource that supports them. Invaluable for cost reports.' },
            { line: 18, text: 'A data source reads something that already exists. It creates nothing.' },
            { line: 20, text: 'A resource has a type and a local name. Together they form its address: aws_s3_bucket.invoices.' },
            { line: 25, text: 'Referring to another resource creates a dependency, so the bucket is made first.' },
          ] },
        { t: 'hand', text: 'You never write "do this first, then that". Terraform builds a dependency graph from your references. Reach for depends_on only when a real dependency has no reference.' },
        { t: 'table', title: 'The building blocks', head: ['Block', 'Purpose', 'Example reference'], rows: [
          ['`resource`', 'Something Terraform creates and manages', '`aws_s3_bucket.invoices.arn`'],
          ['`data`', 'Look up something that exists', '`data.aws_caller_identity.current.account_id`'],
          ['`variable`', 'Input from outside', '`var.environment`'],
          ['`locals`', 'A named expression to avoid repetition', '`local.name_prefix`'],
          ['`output`', 'A value to show or pass to others', '`module.network.vpc_id`'],
          ['`module`', 'A reusable group of resources', '`module.network`'],
        ] },
        { t: 'code', lang: 'hcl', title: 'variables.tf and outputs.tf', code: `variable "region" {
  type    = string
  default = "ap-south-1"
}

variable "environment" {
  type        = string
  description = "Which copy of the system this is."
  validation {
    condition     = contains(["dev", "staging", "prod"], var.environment)
    error_message = "environment must be dev, staging or prod."
  }
}

variable "queues" {
  type    = set(string)
  default = ["emails", "reports"]
}

resource "aws_sqs_queue" "work" {
  for_each = var.queues
  name     = "shop-\${var.environment}-\${each.key}"
}

output "queue_urls" {
  value = { for name, q in aws_sqs_queue.work : name => q.url }
}`,
          notes: [
            { line: 10, text: 'Fail early with a clear message instead of creating a bucket for an environment called prdo.' },
            { line: 21, text: 'One resource per item, addressed by name: aws_sqs_queue.work["emails"].' },
            { line: 22, text: 'each.key is the current item.' },
            { line: 26, text: 'A for expression builds a map of name to URL.' },
          ] },
        { t: 'h3', text: 'Where do values come from?' },
        { t: 'p', text: 'The same code serves every environment because the values change. Put them in a file per environment and pass it with `-var-file`. When a value is set in more than one place, later sources win, so a forgotten shell variable can be quietly overridden, or can quietly fill a gap you did not notice.' },
        { t: 'table', title: 'Variable sources, weakest first', head: ['Source', 'Typical use'], rows: [
          ['`default` in the variable block', 'A safe value that suits most cases'],
          ['Environment variable `TF_VAR_region`', 'Pipelines'],
          ['`terraform.tfvars` and `*.auto.tfvars`', 'Loaded automatically from the folder'],
          ['`-var` and `-var-file` on the command line', 'Explicit choice for one run; the last one given wins'],
        ] },
        { t: 'p', text: 'Leave `environment` without a default, as here. Forgetting it then stops the run with a question instead of silently touching the wrong copy. And keep credentials out of these files completely: the provider picks them up from your signed-in session or from the identity of the pipeline.' },
        { t: 'quiz', q: 'You create several resources from a list that will be edited often. Why prefer for_each over count?', options: ['Each instance is addressed by a stable key, so removing one item does not shift and replace the others', 'for_each applies faster in every case', 'count cannot create more than one resource', 'for_each does not use state'], answer: 0, why: 'count addresses instances by position. Removing an item from the middle renumbers the rest, which can destroy and recreate them.' },
        { t: 'analogy', title: 'An architect drawing and a builder', text: 'Your files are the drawing of the finished house. Terraform is a builder who compares the drawing with what already stands, tells you exactly what will be added or knocked down, and waits for your signature.' },
        { t: 'diagram', kind: 'graph', title: 'The order comes from references', caption: 'Create order follows the arrows; destroy order is the reverse.', nodes: [
          { id: 'id', label: 'caller identity (data)', x: 12, y: 50, tone: 'violet' },
          { id: 'b', label: 'aws_s3_bucket', x: 50, y: 50, tone: 'cyan' },
          { id: 'a', label: 'public access block', x: 88, y: 50, tone: 'amber' },
        ], edges: [{ from: 'id', to: 'b', label: 'account_id', directed: true }, { from: 'b', to: 'a', label: 'bucket id', directed: true }] },
        { t: 'h3', text: 'locals, and count for on or off' },
        { t: 'code', lang: 'hcl', title: 'Name once, switch optional parts', code: `locals {
  name_prefix = "shop-\${var.environment}"
  is_prod     = var.environment == "prod"
}

resource "aws_sqs_queue" "audit" {
  count = local.is_prod ? 1 : 0
  name  = "\${local.name_prefix}-audit"
}`, notes: [
          { line: 2, text: 'A local is computed once and reused.' },
          { line: 7, text: 'count 0 creates nothing; 1 creates one. This is a good use of count. Refer to it as aws_sqs_queue.audit[0].' },
        ] },
        { t: 'h', text: 'Read the plan' },
        { t: 'code', lang: 'bash', title: 'A safe sequence', code: `terraform init
terraform fmt -check -recursive
terraform validate
terraform plan -var="environment=staging" -out=tfplan
terraform apply tfplan`,
          notes: [
            { line: 1, text: 'Downloads providers and modules and writes .terraform.lock.hcl. Commit that lock file.' },
            { line: 2, text: 'Fails if files are not in standard style. Good for CI.' },
            { line: 3, text: 'Checks syntax and types without touching the cloud.' },
            { line: 4, text: 'Saves exactly what you reviewed. The file can contain sensitive values, so protect it.' },
            { line: 5, text: 'Applies that saved plan and nothing else.' },
          ] },
        { t: 'table', title: 'Symbols in a plan', head: ['Symbol', 'Meaning', 'How worried?'], rows: [
          ['`+`', 'Create', 'Low'],
          ['`~`', 'Update in place', 'Check which attribute'],
          ['`-`', 'Destroy', 'High'],
          ['`-/+`', 'Destroy then create (replace)', 'Very high for databases and disks'],
          ['`+/-`', 'Create then destroy', 'Check names and capacity'],
        ] },
        { t: 'callout', kind: 'warn', title: 'Protect what cannot be rebuilt', text: 'Add `lifecycle { prevent_destroy = true }` to databases, and also switch on the deletion protection of the cloud itself. The first guards against a Terraform plan, the second against everyone.' },
        { t: 'hand', text: 'Before approving, search the plan for "must be replaced". Those three words have deleted more data than any attacker I have heard about.' },
        { t: 'quiz', q: 'A plan marks your production database with -/+. What does that mean?', options: ['It will be updated without downtime', 'It will be imported into state', 'It will be destroyed and a new one created, so the data is at risk', 'Nothing changes; it is only refreshed'], answer: 2, why: 'The combined symbol is a replacement. Find the attribute that forces it before doing anything.' },
        { t: 'h3', text: 'Walkthrough: first apply, then one change' },
        { t: 'code', lang: 'text', title: 'Plan for two queues that do not exist yet', code: `Terraform will perform the following actions:

  # aws_sqs_queue.work["emails"] will be created
  + resource "aws_sqs_queue" "work" {
      + name = "shop-staging-emails"
      + url  = (known after apply)
    }

  # aws_sqs_queue.work["reports"] will be created
  ...

Plan: 2 to add, 0 to change, 0 to destroy.`, notes: [
          { line: 3, text: 'The full address of the resource.' },
          { line: 6, text: 'Values the cloud assigns are unknown until it exists.' },
          { line: 12, text: 'Read this line first, every time. Output is shortened.' },
        ] },
        { t: 'table', title: 'What the same code does on later runs', head: ['You change', 'Plan says'], rows: [
          ['Nothing', 'No changes: the cloud already matches'],
          ['Add `"sms"` to `queues`', '1 to add'],
          ['Remove `"reports"`', '1 to destroy: only that queue'],
          ['Rename the queue prefix', 'Replace both, because a queue name cannot be edited'],
        ] },
        { t: 'diagram', kind: 'seq', title: 'What apply talks to', actors: ['you', 'terraform', 'state', 'cloud API'], messages: [
          { from: 0, to: 1, text: 'apply tfplan' },
          { from: 1, to: 2, text: 'lock and read' },
          { from: 1, to: 3, text: 'create queue' },
          { from: 3, to: 1, text: 'id and attributes', dashed: true },
          { from: 1, to: 2, text: 'record them' },
          { from: 1, to: 0, text: 'Apply complete', dashed: true },
        ] },
        { t: 'table', title: 'Terraform errors: symptom, cause, fix', head: ['Message or symptom', 'Cause', 'Fix'], rows: [
          ['`No valid credential sources`', 'Not signed in to the cloud', 'Sign in, then retry'],
          ['`BucketAlreadyExists`', 'Names are shared worldwide', 'Make the name more specific'],
          ['`Provider requirements ... init`', 'New provider or module not downloaded', '`terraform init`'],
          ['Saved plan is stale', 'State changed after you planned', 'Plan again'],
          ['Apply failed halfway', 'Some resources exist and are recorded', 'Fix the error and apply again; it continues'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Without a cloud account, create `main.tf` containing `variable "environment" { type = string }` and `output "name" { value = "shop-" + var.environment }`, run `terraform init` and `terraform validate`, and read the error: HCL cannot add strings with `+`. Change the value to `"shop-${var.environment}"`, then `terraform plan -var="environment=dev"` shows an output of `shop-dev`.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What is the difference between terraform plan and apply?', a: 'Plan compares configuration, state and real resources and shows the proposed changes. Apply executes changes. Applying a saved plan file guarantees you run exactly what was reviewed.' },
          { q: 'How is Terraform different from a shell script that calls the cloud CLI?', a: 'It is declarative. You describe the end state, it tracks what it manages, works out order and only changes differences. A script repeats steps and must handle existing resources and partial failure by itself.' },
          { q: 'What is a provider?', a: 'A plugin that knows one API. It defines resource types and data sources and turns create, read, update and delete into API calls. Versions are constrained in configuration and pinned in the lock file.' },
          { q: 'What happens if an apply fails halfway?', a: 'Resources already created stay and are recorded in state. Terraform does not roll back automatically. Fix the cause and apply again.' },
        ] },
        { t: 'keypoints', items: [
          'Declare the end state; references define the order.',
          'init, plan, review, apply a saved plan.',
          'Prefer `for_each` with stable keys.',
          'Treat replacement of stateful resources as dangerous.',
          'Commit the dependency lock file.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 8
    {
      id: 'terraform-state-modules', title: 'Terraform state, modules and teamwork', minutes: 22, part: 'Part 3 · Infrastructure as code',
      summary: 'The file that remembers everything: where to keep it, how to lock it, and how to reuse code without fear.',
      blocks: [
        { t: 'h', text: 'What state is for' },
        { t: 'p', text: '**State** is Terraform memory. It maps each address in your code, such as `aws_sqs_queue.work["emails"]`, to the real object in the cloud and stores its attributes. Without it, Terraform cannot tell "create this" from "this already exists".' },
        { t: 'diagram', kind: 'graph', title: 'A plan compares three things', nodes: [
          { id: 'code', label: 'Configuration (desired)', x: 15, y: 15, tone: 'violet' },
          { id: 'state', label: 'State (remembered)', x: 85, y: 15, tone: 'amber' },
          { id: 'real', label: 'Cloud (actual)', x: 85, y: 85, tone: 'green' },
          { id: 'plan', label: 'Plan', x: 30, y: 75, tone: 'cyan' },
        ], edges: [
          { from: 'code', to: 'plan', directed: true },
          { from: 'state', to: 'real', label: 'refresh', directed: true },
          { from: 'state', to: 'plan', directed: true },
          { from: 'real', to: 'plan', directed: true },
        ] },
        { t: 'p', text: 'When someone edits a resource by hand, the cloud no longer matches. That gap is **drift**. The next plan shows it and proposes to put things back, or you update the code to accept the change.' },
        { t: 'analogy', title: 'A warehouse stock book', text: 'State is the stock book that says which shelf holds which item. Lose it and the goods are still there, but you no longer know which are yours. Locking means only one clerk writes in the book at a time.' },
        { t: 'code', lang: 'json', title: 'A tiny piece of a state file', code: `{
  "type": "aws_sqs_queue",
  "name": "work",
  "instances": [
    {
      "index_key": "emails",
      "attributes": {
        "name": "shop-staging-emails",
        "url": "https://sqs.ap-south-1.amazonaws.com/123456789012/shop-staging-emails"
      }
    }
  ]
}`, notes: [
          { line: 3, text: 'Together with type, this is the address in your code.' },
          { line: 6, text: 'The for_each key.' },
          { line: 9, text: 'The real object it maps to. Shortened: never edit this file by hand.' },
        ] },
        { t: 'table', title: 'How the three sides combine', head: ['In code', 'In state', 'In the cloud', 'Plan'], rows: [
          ['yes', 'no', 'no', 'Create'],
          ['yes', 'yes', 'yes, same', 'Nothing'],
          ['yes', 'yes', 'yes, edited by hand', 'Update back'],
          ['no', 'yes', 'yes', 'Destroy'],
          ['yes', 'yes', 'deleted by hand', 'Create again'],
          ['yes', 'no', 'yes', 'Tries to create and may fail: import it'],
        ] },
        { t: 'h', text: 'Remote state with locking' },
        { t: 'p', text: 'State on a laptop cannot be shared and is easily lost. Teams use a **remote backend** that stores it centrally and **locks** it, so two applies never write at the same time.' },
        { t: 'code', lang: 'hcl', title: 'backend.tf', code: `terraform {
  backend "s3" {
    bucket       = "acme-terraform-state"
    key          = "shop/prod/network.tfstate"
    region       = "ap-south-1"
    encrypt      = true
    use_lockfile = true
  }
}`,
          notes: [
            { line: 3, text: 'Create this bucket once, separately. Turn on versioning so an older state can be recovered.' },
            { line: 4, text: 'One key per environment and component keeps the damage of a mistake small.' },
            { line: 6, text: 'State often contains sensitive values. Encrypt it and restrict who can read it.' },
            { line: 7, text: 'Locking with a lock file in S3 itself. The older DynamoDB table method is deprecated.' },
          ] },
        { t: 'callout', kind: 'warn', title: 'State is sensitive', text: 'Marking a variable `sensitive` hides it from screen output but it can still be written to state. Never commit state to Git. Newer **ephemeral** values and **write-only** arguments (such as `password_wo`) let supported providers use a secret without storing it.' },
        { t: 'hand', text: 'Stuck lock? Find out who holds it before running force-unlock. If their apply is still running, unlocking is how you corrupt state.' },
        { t: 'quiz', q: 'Why does a team need state locking?', options: ['To make plans run faster', 'To stop two runs writing the same state at once and corrupting or overwriting it', 'To encrypt the configuration files', 'To prevent anyone from changing resources in the console'], answer: 1, why: 'A lock serialises operations on one state. It does nothing about manual changes in the cloud console.' },
        { t: 'h', text: 'Refactoring without destroying' },
        { t: 'p', text: 'Rename a resource in code and Terraform sees one thing gone and a new thing wanted. You tell it the truth with blocks that are reviewed like any other code.' },
        { t: 'code', lang: 'hcl', title: 'refactor.tf', code: `moved {
  from = aws_s3_bucket.invoices
  to   = aws_s3_bucket.billing_documents
}

import {
  to = aws_s3_bucket.legacy_uploads
  id = "acme-legacy-uploads"
}

removed {
  from = aws_sqs_queue.old_jobs
  lifecycle {
    destroy = false
  }
}`,
          notes: [
            { line: 1, text: 'Same real object, new name in code. No destroy.' },
            { line: 6, text: 'Adopt something created by hand. You also write its resource block (or generate a draft with plan -generate-config-out).' },
            { line: 14, text: 'Stop managing it but leave the real queue alive.' },
          ] },
        { t: 'table', title: 'State commands for careful moments', head: ['Command', 'Does', 'Caution'], rows: [
          ['`terraform state list`', 'Shows managed addresses', 'Safe'],
          ['`terraform state show ADDR`', 'Shows stored attributes', 'May print sensitive data'],
          ['`terraform plan -refresh-only`', 'Shows drift without changing resources', 'Safe to review'],
          ['`terraform state rm ADDR`', 'Forgets an object', 'Prefer a `removed` block'],
          ['`terraform force-unlock ID`', 'Removes a stuck lock', 'Only when no run is active'],
        ] },
        { t: 'diagram', kind: 'seq', title: 'Two people apply at once', actors: ['Asha', 'lock file', 'Ravi'], messages: [
          { from: 0, to: 1, text: 'take the lock' },
          { from: 1, to: 0, text: 'yours', dashed: true },
          { from: 2, to: 1, text: 'take the lock' },
          { from: 1, to: 2, text: 'error: held by Asha', dashed: true },
          { from: 0, to: 1, text: 'apply done, release' },
          { from: 2, to: 1, text: 'retry: take the lock' },
        ] },
        { t: 'h', text: 'Modules' },
        { t: 'p', text: 'A **module** is a folder of Terraform with inputs and outputs. The folder you run is the **root module**; the ones it calls are child modules. A good module encodes your standards once: encryption on, logging on, sensible names.' },
        { t: 'code', lang: 'hcl', title: 'environments/prod/main.tf', code: `module "orders_queue" {
  source = "git::https://github.com/acme/tf-modules.git//queue?ref=v2.4.0"

  name              = "orders"
  environment       = "prod"
  max_receive_count = 5
}

module "network" {
  source  = "terraform-aws-modules/vpc/aws"
  version = "~> 6.0"

  name = "shop-prod"
  cidr = "10.20.0.0/16"
}

output "orders_queue_url" {
  value = module.orders_queue.url
}`,
          notes: [
            { line: 2, text: 'A Git source. The double slash picks a sub-folder and ref pins a tag, so production does not change by surprise.' },
            { line: 6, text: 'Inputs are the variables of the module. Keep the list short.' },
            { line: 11, text: 'Registry modules are pinned with version. Read what a public module creates before trusting it.' },
            { line: 18, text: 'Only values the module exposes as outputs are visible to the caller.' },
          ] },
        { t: 'diagram', kind: 'tree', title: 'A layout that scales calmly', root: { label: 'infra/', tone: 'violet', children: [
          { label: 'modules/', sub: 'reusable building blocks', children: [{ label: 'queue' }, { label: 'service' }] },
          { label: 'environments/', sub: 'one state each', tone: 'amber', children: [
            { label: 'staging', sub: 'own backend key' },
            { label: 'prod', sub: 'own account and key', tone: 'green' },
          ] },
        ] } },
        { t: 'p', text: '**Workspaces** give several states for the same configuration. They are handy for short-lived copies. For staging and production, separate folders (and ideally separate cloud accounts) make it much harder to apply to the wrong place.' },
        { t: 'h3', text: 'Inside a module' },
        { t: 'code', lang: 'hcl', title: 'modules/queue/main.tf', code: `variable "name" { type = string }
variable "environment" { type = string }
variable "max_receive_count" {
  type    = number
  default = 5
}

resource "aws_sqs_queue" "dead" {
  name = "\${var.environment}-\${var.name}-dead"
}

resource "aws_sqs_queue" "this" {
  name = "\${var.environment}-\${var.name}"
  redrive_policy = jsonencode({
    deadLetterTargetArn = aws_sqs_queue.dead.arn
    maxReceiveCount     = var.max_receive_count
  })
}

output "url" {
  value = aws_sqs_queue.this.url
}`, notes: [
          { line: 1, text: 'Inputs: what a caller may choose.' },
          { line: 9, text: 'The standard is built in: every queue gets a dead-letter queue.' },
          { line: 14, text: 'After this many failed receives, a message moves aside.' },
          { line: 21, text: 'The only value callers can see.' },
        ] },
        { t: 'p', text: 'Calling it with `name = "orders"` and `environment = "prod"` creates `prod-orders` and `prod-orders-dead`, and `module.orders_queue.url` is the first one.' },
        { t: 'h', text: 'Terraform in a team' },
        { t: 'steps', items: [
          { title: 'Open a pull request', text: 'CI runs fmt, validate, a security scanner and plan, then posts the plan for review.' },
          { title: 'Review the plan, not only the code', text: 'A one line change can replace a database.' },
          { title: 'Apply from the pipeline', text: 'Use short-lived credentials. No laptop holds production keys.' },
          { title: 'Detect drift on a schedule', text: 'Run plan with `-detailed-exitcode`: exit 2 means there are changes.' },
        ] },
        { t: 'code', lang: 'hcl', title: 'tests/queue.tftest.hcl', code: `run "names_follow_the_standard" {
  command = plan

  variables {
    name        = "orders"
    environment = "staging"
  }

  assert {
    condition     = aws_sqs_queue.this.name == "staging-orders"
    error_message = "Queue name must be environment-name."
  }
}`,
          notes: [
            { line: 2, text: 'Check the plan only. Using apply here creates real resources and then cleans them up.' },
            { line: 10, text: 'Run terraform test from the module folder. This protects every team that uses the module.' },
          ] },
        { t: 'hand', text: 'One giant state for the whole company means every plan is slow and every mistake is large. Split by team and by how often things change.' },
        { t: 'quiz', q: 'You rename a resource in your code and the plan wants to destroy and recreate it. What is the right fix?', options: ['Run apply twice', 'Delete the state file', 'Use terraform force-unlock', 'Add a moved block from the old address to the new one'], answer: 3, why: 'A moved block updates the address in state while keeping the real object.' },
        { t: 'table', title: 'State problems: symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`Error acquiring the state lock`', 'Another run, or one that crashed', 'Confirm nobody is running, then force-unlock'],
          ['Plan wants to create everything again', 'Wrong backend key or folder, so the state is empty', 'Check where you are; do not apply'],
          ['Plan keeps reverting a manual change', 'Drift', 'Put the change in code'],
          ['State lost', 'No versioning', 'Restore the bucket version, or import resources one by one'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Using the built-in resource `terraform_data` (no cloud needed), create `resource "terraform_data" "a" { input = "x" }`, apply, then rename it to `"b"` and plan: you see 1 to add and 1 to destroy. Add a `moved` block from `terraform_data.a` to `terraform_data.b`. A correct result: the plan reports the move with 0 to add and 0 to destroy.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What is Terraform state and how do you manage it in a team?', a: 'It maps configuration to real objects. Keep it in an encrypted, versioned remote backend with locking and tight access, split it by environment and component, and never commit it.' },
          { q: 'Someone changed a security group by hand. What happens next?', a: 'The next plan detects drift and proposes to restore the declared rules. Talk to the person, then either apply to revert or copy the change into code through review.' },
          { q: 'How do you recover from a lost or damaged state file?', a: 'Restore a previous version from the versioned bucket. If none exists, rebuild by importing each real resource. This is why versioning and restricted access matter.' },
          { q: 'When would you write a module?', a: 'When the same group of resources, with the same standards, is needed more than once. Avoid thin wrappers around a single resource that add inputs without adding value.' },
        ] },
        { t: 'keypoints', items: [
          'State maps code to reality; protect it like a secret.',
          'Use a remote backend with locking and versioning.',
          '`moved`, `import` and `removed` blocks make refactoring reviewable.',
          'Pin module versions and keep environments in separate states.',
          'Review plans in pull requests and check for drift on a schedule.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 9
    {
      id: 'ansible-config-management', title: 'Configuration management with Ansible', minutes: 20, part: 'Part 3 · Infrastructure as code',
      summary: 'Terraform creates the machines. Ansible makes what is inside them correct, again and again.',
      blocks: [
        { t: 'h', text: 'Where Ansible fits' },
        { t: 'p', text: 'After a server exists, someone must install packages, write config files, create users and keep services running. **Configuration management** describes that desired state and enforces it. **Ansible** is popular because it needs no agent: it connects over SSH (or WinRM for Windows) from a **control node** and needs little more than Python on a Linux target.' },
        { t: 'table', title: 'Right tool for the job', head: ['Need', 'Usual tool', 'Why'], rows: [
          ['Create networks, servers, databases', 'Terraform or OpenTofu', 'Tracks cloud resources in state'],
          ['Configure the inside of long-lived servers', 'Ansible', 'Agentless, readable, good at ordered tasks'],
          ['Ship an application', 'Container image', 'Built once and replaced, not edited'],
          ['Prepare a machine image', 'Packer, optionally running Ansible', 'New servers boot already configured'],
        ] },
        { t: 'compare', left: { title: 'Mutable servers', tone: 'neutral', items: ['Update machines in place', 'Fits databases, legacy and on-premise systems', 'Risk: each server slowly becomes unique'] }, right: { title: 'Immutable servers', tone: 'good', items: ['Build a new image and replace machines', 'Rollback means using the previous image', 'Risk: image pipeline needs care'] } },
        { t: 'diagram', kind: 'flow', title: 'One playbook run', direction: 'row', steps: [
          { label: 'Inventory', sub: 'which hosts', tone: 'gray' },
          { label: 'Gather facts', sub: 'learn each machine', tone: 'violet' },
          { label: 'Tasks in order', sub: 'change only if needed', tone: 'cyan' },
          { label: 'Handlers', sub: 'react to changes', tone: 'amber' },
          { label: 'Recap', sub: 'ok, changed, failed', tone: 'green' },
        ] },
        { t: 'code', lang: 'yaml', title: 'inventory.yml', code: `all:
  children:
    web:
      hosts:
        web1.shop.internal:
        web2.shop.internal:
      vars:
        worker_processes: 4
  vars:
    ansible_user: deploy`,
          notes: [
            { line: 3, text: 'A group. Playbooks target groups, not individual machines.' },
            { line: 8, text: 'A variable for this group. Larger projects move these into group_vars/ files.' },
            { line: 10, text: 'The SSH user for every host.' },
          ] },
        { t: 'code', lang: 'yaml', title: 'web.yml', code: `- name: Configure web servers
  hosts: web
  become: true
  serial: 1
  tasks:
    - name: Install nginx
      ansible.builtin.apt:
        name: nginx
        state: present
        update_cache: true
        cache_valid_time: 3600

    - name: Write the site configuration
      ansible.builtin.template:
        src: templates/shop.conf.j2
        dest: /etc/nginx/conf.d/shop.conf
        mode: "0644"
      notify: Reload nginx

    - name: Ensure nginx is running and starts at boot
      ansible.builtin.systemd_service:
        name: nginx
        state: started
        enabled: true

    - name: Show the distribution
      ansible.builtin.debug:
        msg: "Running on {{ ansible_facts['distribution'] }}"

  handlers:
    - name: Reload nginx
      ansible.builtin.systemd_service:
        name: nginx
        state: reloaded`,
          notes: [
            { line: 3, text: 'Run tasks with sudo.' },
            { line: 4, text: 'One host at a time, so the other keeps serving. This is a rolling update.' },
            { line: 7, text: 'The full module name (collection.module) avoids ambiguity.' },
            { line: 9, text: 'Describes a state, not an action. If nginx is installed, nothing happens.' },
            { line: 18, text: 'The handler runs only if this task changed the file, and only once, at the end of the play.' },
            { line: 28, text: 'Read facts through ansible_facts. The old habit of bare variables such as ansible_distribution is deprecated.' },
          ] },
        { t: 'hand', text: 'Run the same playbook twice. The second run should report changed=0. If it does not, some task is lying about its state, usually a shell command.' },
        { t: 'analogy', title: 'A checklist for preparing hotel rooms', text: 'The list says "two towels on the rail", not "add two towels". A cleaner who finds two does nothing; one who finds none fetches two. That is why following the list twice is harmless.' },
        { t: 'diagram', kind: 'seq', title: 'One task on one host', actors: ['control node', 'web1'], messages: [
          { from: 0, to: 1, text: 'SSH in and copy the small module' },
          { from: 1, to: 1, text: 'check: is nginx installed?' },
          { from: 1, to: 1, text: 'not installed: install it' },
          { from: 1, to: 0, text: 'result: changed', dashed: true },
          { from: 0, to: 1, text: 'next run: same check' },
          { from: 1, to: 0, text: 'result: ok, nothing done', dashed: true },
        ] },
        { t: 'h3', text: 'Reading the recap' },
        { t: 'code', lang: 'text', title: 'First run, then second run', code: `PLAY RECAP *********************************************
web1.shop.internal : ok=6  changed=3  unreachable=0  failed=0
web2.shop.internal : ok=6  changed=3  unreachable=0  failed=0

PLAY RECAP *********************************************
web1.shop.internal : ok=5  changed=0  unreachable=0  failed=0
web2.shop.internal : ok=5  changed=0  unreachable=0  failed=0`, notes: [
          { line: 2, text: 'ok counts every successful task, including the changed ones and fact gathering.' },
          { line: 6, text: 'One fewer: the handler did not run, because nothing changed.' },
        ] },
        { t: 'diagram', kind: 'flow', title: 'When a handler runs', caption: 'No change means no notification and no reload.', steps: [
          { label: 'template task', sub: 'file differs?', tone: 'violet' },
          { label: 'yes: changed', sub: 'notify queued', tone: 'amber' },
          { label: 'other tasks run', tone: 'amber' },
          { label: 'end of play', sub: 'reload once', tone: 'green' },
        ] },
        { t: 'h', text: 'Idempotency' },
        { t: 'p', text: 'An operation is **idempotent** if doing it many times gives the same result as doing it once. Modules check before they act. `command` and `shell` cannot know what your script did, so they report a change every time unless you guide them.' },
        { t: 'codetabs', tabs: [
          { label: 'Fragile', lang: 'yaml', code: `- name: Add the app user
  ansible.builtin.shell: useradd shopapp && mkdir /srv/shop`,
            notes: [{ line: 2, text: 'Fails on the second run because the user already exists.' }] },
          { label: 'Idempotent', lang: 'yaml', code: `- name: Add the app user
  ansible.builtin.user:
    name: shopapp
    system: true

- name: Create the app folder
  ansible.builtin.file:
    path: /srv/shop
    state: directory
    owner: shopapp
    mode: "0750"`,
            notes: [{ line: 2, text: 'Creates the user only when missing.' }, { line: 9, text: 'States what should exist, including owner and permissions.' }] },
        ] },
        { t: 'quiz', q: 'A task restarts a service on every playbook run, even when nothing changed. What is the usual fix?', options: ['Add ignore_errors to the task', 'Move the restart into a handler that is notified by the task which changes the config', 'Run the playbook less often', 'Use the shell module'], answer: 1, why: 'Handlers run only when a notifying task reports a change, which avoids needless restarts.' },
        { t: 'h3', text: 'Templates, variables and precedence' },
        { t: 'p', text: 'A template is a normal config file with **Jinja2** placeholders. Ansible fills it in separately for each host, so one file serves every server. The `validate` option of the template module can run a checker against the new file before it replaces the old one, whenever the program offers a way to check a single file.' },
        { t: 'code', lang: 'nginx', title: 'templates/shop.conf.j2', code: `# Managed by Ansible. Local edits will be overwritten.
upstream shop_app {
{% for port in app_ports | default([8080, 8081]) %}
    server 127.0.0.1:{{ port }};
{% endfor %}
}

server {
    listen 80;
    server_name {{ inventory_hostname }};

    location / {
        proxy_pass http://shop_app;
    }
}`,
          notes: [
            { line: 1, text: 'Tells the next person not to edit this by hand.' },
            { line: 3, text: 'A loop, with a fallback list when the variable is not defined.' },
            { line: 10, text: 'A built-in variable: the name of the current host as written in the inventory.' },
          ] },
        { t: 'p', text: 'The same variable can be set in many places. A useful rule of thumb: role `defaults` are the weakest and exist to be overridden, `group_vars` beat them, `host_vars` beat group values, and `-e` on the command line beats everything. Define each value in one place where you can, or you will spend an afternoon asking why a change has no effect.' },
        { t: 'h3', text: 'The same work packaged as a role' },
        { t: 'diagram', kind: 'tree', title: 'A role on disk', root: { label: 'roles', children: [
          { label: 'webserver', children: [
            { label: 'defaults', sub: 'main.yml: values meant to be overridden' },
            { label: 'tasks', sub: 'main.yml: what to do' },
            { label: 'handlers', sub: 'main.yml: Reload nginx' },
            { label: 'templates', sub: 'shop.conf.j2' },
          ] },
        ] } },
        { t: 'code', lang: 'yaml', title: 'site.yml', code: `- name: Configure web servers
  hosts: web
  become: true
  roles:
    - role: webserver
      vars:
        app_ports: [8080, 8081]`, notes: [
          { line: 5, text: 'Ansible finds roles/webserver and runs its tasks, handlers and templates.' },
          { line: 7, text: 'Override a default for this use. The playbook now reads like a list of what a server is.' },
        ] },
        { t: 'h', text: 'Roles, secrets and safety' },
        { t: 'p', text: 'A **role** is a reusable folder with `tasks/`, `handlers/`, `templates/` and `defaults/`. **Collections** package roles and modules for sharing. **Ansible Vault** encrypts secret values so the file can live in Git.' },
        { t: 'code', lang: 'bash', title: 'Check before you change', code: `ansible web -i inventory.yml -m ansible.builtin.ping
ansible-lint web.yml
ansible-vault encrypt group_vars/web/vault.yml
ansible-playbook -i inventory.yml web.yml --check --diff --ask-vault-pass
ansible-playbook -i inventory.yml web.yml --limit web1.shop.internal --ask-vault-pass`,
          notes: [
            { line: 1, text: 'Not a network ping: it checks SSH login and Python on each host.' },
            { line: 2, text: 'Catches deprecated syntax and risky habits.' },
            { line: 4, text: 'Dry run showing file differences. Some tasks cannot be simulated, so treat it as a strong hint.' },
            { line: 5, text: 'Try on one host first.' },
          ] },
        { t: 'callout', kind: 'tip', title: 'Keep secrets out of logs', text: 'Add `no_log: true` to tasks that handle passwords or tokens. Verbose output is often kept in CI logs for months.' },
        { t: 'hand', text: 'Never fix a managed server by hand and walk away. The next run quietly reverts you, usually at the worst moment. Change the playbook.' },
        { t: 'quiz', q: 'Why is Ansible called agentless?', options: ['It does not need an inventory', 'It cannot change remote machines', 'It runs only inside containers', 'It connects over existing channels such as SSH and needs no permanent daemon on the managed machine'], answer: 3, why: 'The control node pushes work over SSH or WinRM. Nothing Ansible-specific stays running on the targets.' },
        { t: 'table', title: 'Ansible problems: symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`UNREACHABLE`', 'SSH fails: address, user or key', 'Try plain `ssh` with the same user'],
          ['`Missing sudo password`', '`become` needs one', 'Add `-K` or configure sudo for the deploy user'],
          ['A variable is undefined', 'Wrong group or file name', '`ansible-inventory --host NAME` shows what a host gets'],
          ['The handler never ran', 'A later task failed first, or nothing changed', 'Fix the failure; `--force-handlers` if needed'],
          ['YAML syntax error near `{{`', 'A value starting with a brace is unquoted', 'Quote the whole value'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write a playbook with `hosts: localhost` and `connection: local` that uses `ansible.builtin.copy` to write `content: "hello"` to `/tmp/ansible-demo.txt`. Run it twice. A correct result shows `changed=1` first and `changed=0` second. Delete the file and run again: `changed=1`.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What is idempotency and why does it matter?', a: 'Repeating the run leaves the same end state. It makes retries safe, allows scheduled enforcement and makes the changed count a meaningful signal.' },
          { q: 'Ansible or Terraform?', a: 'They overlap but have different strengths. Terraform manages the lifecycle of cloud resources with state. Ansible configures systems and orchestrates ordered steps. Many teams use both.' },
          { q: 'How do you roll out a change to 200 servers safely?', a: 'Test in staging, run check mode, apply to one canary host, then use serial batches with max_fail_percentage and health checks so the run stops before the damage spreads.' },
        ] },
        { t: 'keypoints', items: [
          'Ansible pushes configuration over SSH, no agent needed.',
          'Prefer modules to shell so runs stay idempotent.',
          'Handlers react to real changes.',
          'Use roles for reuse, Vault for secrets, check and diff before applying.',
          'Immutable images reduce the need to configure live servers.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 10
    {
      id: 'cicd-gitops-strategies', title: 'Advanced CI/CD, GitOps and release strategies', minutes: 22, part: 'Part 4 · Ship and operate',
      summary: 'Short-lived credentials, one promoted artifact, a cluster that pulls from Git, and releases that fail small.',
      blocks: [
        { t: 'h', text: 'Beyond test, build, deploy' },
        { t: 'p', text: 'You have already written a GitHub Actions pipeline. A team pipeline adds four concerns: no long-lived cloud keys, one image identified by its **digest** (a content hash that cannot be moved, unlike a tag), controlled promotion between environments, and a release method that limits damage.' },
        { t: 'diagram', kind: 'seq', title: 'Keyless login to the cloud with OIDC', actors: ['CI job', 'GitHub token service', 'Cloud IAM'], messages: [
          { from: 0, to: 1, text: 'give me an identity token' },
          { from: 1, to: 0, text: 'signed token: repo, branch, environment', dashed: true },
          { from: 0, to: 2, text: 'assume role, here is the token' },
          { from: 2, to: 0, text: 'temporary credentials', dashed: true },
        ] },
        { t: 'code', lang: 'yaml', title: '.github/workflows/release.yml', code: `name: release
on:
  push:
    branches: [main]
permissions:
  contents: read
  id-token: write
concurrency:
  group: release-main
  cancel-in-progress: false
jobs:
  publish:
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v7
      - uses: aws-actions/configure-aws-credentials@v6
        with:
          role-to-assume: arn:aws:iam::123456789012:role/shop-release
          aws-region: ap-south-1
      - uses: aws-actions/amazon-ecr-login@v2
        id: ecr
      - uses: docker/build-push-action@v7
        with:
          context: .
          push: true
          tags: \${{ steps.ecr.outputs.registry }}/orders:\${{ github.sha }}`,
          notes: [
            { line: 7, text: 'Lets the job request an OIDC identity token. Without it, keyless login fails.' },
            { line: 10, text: 'Queue releases instead of cancelling one halfway through.' },
            { line: 14, text: 'A GitHub environment can require approval and limit which branches may use it.' },
            { line: 16, text: 'Version tags keep the sample readable. In real repositories pin third-party actions to a full commit SHA.' },
            { line: 19, text: 'No access key anywhere. The cloud role must trust only this repository and environment.' },
            { line: 27, text: 'Tag with the commit, so any running image can be traced to its source.' },
          ] },
        { t: 'callout', kind: 'warn', title: 'Check the trust policy', text: 'An OIDC role that trusts any repository on GitHub is an open door. Restrict the subject claim to your repository and the branch or environment that may deploy.' },
        { t: 'hand', text: 'A pipeline is production access with a YAML file in front of it. Review changes to workflows as carefully as changes to code, perhaps more.' },
        { t: 'h3', text: 'Pipelines that many teams share' },
        { t: 'p', text: 'Copying the same 80 lines into thirty repositories means thirty places to fix. GitHub offers **reusable workflows** (a whole workflow called from another with `workflow_call`) and **composite actions** (a bundle of steps). Keep the shared version in one repository, version it, and let teams upgrade deliberately.' },
        { t: 'table', title: 'Making a slow pipeline fast', head: ['Technique', 'Helps when', 'Watch out for'], rows: [
          ['Dependency and layer caching', 'Time goes into downloads and rebuilds', 'A cache is a convenience, never the only copy'],
          ['Matrix and parallel jobs', 'Independent tests run one after another', 'Shared test databases that collide'],
          ['Run only what changed', 'A large repository with many services', 'Missing a hidden dependency'],
          ['Quarantine flaky tests', 'People rerun until green', 'Give each one an owner and a deadline'],
        ] },
        { t: 'analogy', title: 'Tasting a new dish', text: 'A canary is serving the new dish to one table first and watching faces. Blue-green is a second kitchen ready to take over at a word. GitOps is a printed menu on the wall: the kitchen cooks what the menu says, and to change dinner you change the menu.' },
        { t: 'h3', text: 'Tags move, digests do not' },
        { t: 'code', lang: 'bash', title: 'Promote exactly what you tested', code: `REPO=123456789012.dkr.ecr.ap-south-1.amazonaws.com/orders
docker buildx imagetools inspect "$REPO:$GIT_SHA" --format '{{.Manifest.Digest}}'
# then reference it in production as:
#   image: 123456789012.dkr.ecr.ap-south-1.amazonaws.com/orders@sha256:<digest>`, notes: [
          { line: 2, text: 'Asks the registry for the content hash behind the tag.' },
          { line: 4, text: 'An @ reference always means those exact bytes, even if someone pushes the tag again.' },
        ] },
        { t: 'h', text: 'Release strategies' },
        { t: 'table', title: 'Choose by risk and cost', head: ['Strategy', 'How it works', 'Rollback', 'Cost or catch'], rows: [
          ['Recreate', 'Stop old, start new', 'Redeploy old', 'Downtime'],
          ['Rolling', 'Replace pods a few at a time', 'Roll back, takes a while', 'Two versions serve together'],
          ['Blue-green', 'Run both, switch traffic at once', 'Switch back instantly', 'Double capacity during release'],
          ['Canary', 'Send a small share first, then more', 'Shift traffic back', 'Needs good metrics and traffic splitting'],
          ['Feature flag', 'Ship code switched off, enable for some users', 'Turn the flag off', 'Old flags must be cleaned up'],
        ] },
        { t: 'diagram', kind: 'flow', title: 'A canary with an automatic gate', direction: 'row', steps: [
          { label: '5% traffic', sub: 'new version', tone: 'amber' },
          { label: 'Analyse', sub: 'errors and latency', tone: 'violet' },
          { label: '25%, then 50%', sub: 'analyse again', tone: 'cyan' },
          { label: '100%', sub: 'old version removed', tone: 'green' },
        ], edges: ['wait', 'healthy', 'healthy'] },
        { t: 'h3', text: 'Database changes: expand, then contract' },
        { t: 'p', text: 'During any gradual release, old and new code run against one database. So add first (a new nullable column), deploy code that writes both, copy old data, switch reads, and remove the old column in a **later** release. A rename in one step breaks whichever version does not expect it.' },
        { t: 'quiz', q: 'Which strategy lets you return to the previous version almost instantly, at the price of running two full copies during the release?', options: ['Blue-green', 'Recreate', 'Rolling update', 'A nightly batch deploy'], answer: 0, why: 'Blue-green keeps the old environment running, so switching back is a traffic change.' },
        { t: 'h3', text: 'Walkthrough: a canary with numbers' },
        { t: 'p', text: 'The rule: abort if the new version has an error rate above 1 percent. Traffic is 1,000 requests a minute.' },
        { t: 'table', title: 'Five minutes at each step', head: ['Step', 'New version gets', 'Errors seen', 'Error rate', 'Decision'], rows: [
          ['5%', '250 requests', '1', '0.4%', 'Continue'],
          ['25%', '1,250 requests', '9', '0.7%', 'Continue'],
          ['50%', '2,500 requests', '80', '3.2%', 'Abort: all traffic back to stable'],
        ] },
        { t: 'p', text: 'Two lessons: some problems appear only under more load, and a canary needs enough traffic to judge. At 10 requests a minute, 5 percent is 2 or 3 requests in five minutes, which proves nothing.' },
        { t: 'h', text: 'GitOps: the cluster pulls' },
        { t: 'p', text: 'In classic push delivery, the pipeline holds cluster credentials and runs apply. In **GitOps**, an agent inside the cluster, such as **Argo CD** or **Flux**, watches a Git repository and reconciles the cluster to match it. Deploying means merging. Rolling back means reverting.' },
        { t: 'diagram', kind: 'graph', title: 'CI builds, Git records, the cluster pulls', nodes: [
          { id: 'app', label: 'App repo', x: 8, y: 20, tone: 'violet' },
          { id: 'ci', label: 'CI', x: 35, y: 20, tone: 'cyan' },
          { id: 'reg', label: 'Image registry', x: 70, y: 12, tone: 'amber' },
          { id: 'conf', label: 'Config repo', x: 35, y: 75, tone: 'violet' },
          { id: 'argo', label: 'GitOps agent', x: 68, y: 75, tone: 'green' },
          { id: 'k8s', label: 'Cluster', x: 94, y: 50, tone: 'green' },
        ], edges: [
          { from: 'app', to: 'ci', directed: true },
          { from: 'ci', to: 'reg', label: 'push image', directed: true },
          { from: 'ci', to: 'conf', label: 'PR: new digest', directed: true },
          { from: 'argo', to: 'conf', label: 'watches', directed: true },
          { from: 'argo', to: 'k8s', label: 'sync', directed: true },
          { from: 'k8s', to: 'reg', label: 'pull', directed: true },
        ] },
        { t: 'code', lang: 'yaml', title: 'Argo CD Application', code: `apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: orders-prod
  namespace: argocd
spec:
  project: shop
  source:
    repoURL: https://github.com/acme/shop-config.git
    targetRevision: main
    path: apps/orders/overlays/prod
  destination:
    server: https://kubernetes.default.svc
    namespace: shop
  syncPolicy:
    automated:
      prune: true
      selfHeal: true`,
          notes: [
            { line: 7, text: 'An Argo CD project limits which repositories and namespaces this application may use.' },
            { line: 11, text: 'The folder of manifests that describes production.' },
            { line: 13, text: 'The cluster Argo CD itself runs in.' },
            { line: 17, text: 'Delete objects that were removed from Git.' },
            { line: 18, text: 'Undo manual edits in the cluster, so Git stays the truth.' },
          ] },
        { t: 'hand', text: 'With selfHeal on, kubectl edit at 2 a.m. is silently undone. Know your team way to pause sync before you need it.' },
        { t: 'diagram', kind: 'seq', title: 'A GitOps deploy and rollback', actors: ['CI', 'config repo', 'agent in cluster', 'cluster'], messages: [
          { from: 0, to: 1, text: 'pull request: set new digest' },
          { from: 1, to: 1, text: 'reviewed and merged' },
          { from: 2, to: 1, text: 'anything new?' },
          { from: 2, to: 3, text: 'apply the difference' },
          { from: 1, to: 1, text: 'revert the commit' },
          { from: 2, to: 3, text: 'apply: previous version returns' },
        ] },
        { t: 'h', text: 'Progressive delivery' },
        { t: 'p', text: 'A plain Deployment cannot weigh traffic or judge metrics. **Argo Rollouts** or **Flagger** add that. The fragment below replaces the rolling strategy of a Rollout object.' },
        { t: 'code', lang: 'yaml', title: 'Rollout strategy fragment', code: `strategy:
  canary:
    steps:
      - setWeight: 5
      - pause: { duration: 5m }
      - analysis:
          templates:
            - templateName: error-rate
      - setWeight: 50
      - pause: {}`,
          notes: [
            { line: 4, text: 'Exact percentages need a supported gateway or mesh. Without one, the weight is approximated by pod counts.' },
            { line: 6, text: 'An AnalysisTemplate queries a metrics source. A failure aborts the rollout and returns traffic to the stable version.' },
            { line: 10, text: 'An empty pause waits for a person to promote.' },
          ] },
        { t: 'quiz', q: 'In a GitOps setup with self-healing enabled, how should you make a permanent change to production replica settings?', options: ['Edit the live object with kubectl', 'Restart the GitOps agent', 'Change the manifest in the config repository through a reviewed merge', 'Change the image registry'], answer: 2, why: 'Git is the desired state. Live edits are reverted by reconciliation.' },
        { t: 'table', title: 'Pipeline and release problems', head: ['Symptom', 'Cause', 'Fix'], rows: [
          [
            '`Not authorized to perform sts:AssumeRoleWithWebIdentity`',
            'Trust policy subject does not match, or `id-token: write` missing',
            'Compare repository, branch and environment',
          ],
          [
            'Argo CD shows `OutOfSync` forever',
            'Something else keeps changing the object, such as an autoscaler on `replicas`',
            'Remove the field from Git or ignore the difference',
          ],
          ['Rollback works but data looks wrong', 'The release changed the database', 'Expand then contract'],
          ['A secret is needed in the config repo', 'Plain values must not be committed', 'An external secrets tool or encrypted secrets'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'For a payment service with low night traffic, choose a release strategy and write how you would undo it. A strong answer picks blue-green (or a canary only in busy hours), keeps the database change backward compatible, and states the undo as "switch traffic back", with the metric that triggers it.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'Push-based versus pull-based deployment?', a: 'Push: the pipeline connects to the cluster and applies, so CI holds powerful credentials. Pull: an in-cluster agent fetches desired state from Git, detects drift and keeps credentials inside the cluster, at the cost of running that agent.' },
          { q: 'How would you promote a release from staging to production?', a: 'Take the exact image digest that passed staging and change the production configuration to it through a pull request or an environment approval. Do not rebuild.' },
          { q: 'When is a canary a poor choice?', a: 'When traffic is too low to produce a meaningful signal, when versions cannot run side by side, or when nobody has defined which metrics decide success.' },
          { q: 'How do you keep secrets out of a GitOps repository?', a: 'Commit references only, for example ExternalSecret objects, or encrypted forms such as SOPS or Sealed Secrets. The plain value stays in a secret manager or is decrypted inside the cluster.' },
        ] },
        { t: 'keypoints', items: [
          'Use OIDC for temporary cloud credentials and restrict who is trusted.',
          'Build once; promote by digest.',
          'Rolling, blue-green and canary trade cost against speed of recovery.',
          'GitOps makes Git the source of truth and the cluster pulls.',
          'Database changes must work with both versions.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 11
    {
      id: 'monitoring-prometheus-grafana', title: 'Monitoring with Prometheus and Grafana', minutes: 22, part: 'Part 4 · Ship and operate',
      summary: 'Turn running software into numbers, ask good questions in PromQL, and alert only when someone must act.',
      blocks: [
        { t: 'h', text: 'How Prometheus works' },
        { t: 'p', text: '**Prometheus** collects **metrics**, numbers measured over time. Unusually, it **pulls**: on a schedule it fetches a plain text page, usually `/metrics`, from each target. It discovers targets from Kubernetes, stores samples in its own time-series database and evaluates rules.' },
        { t: 'diagram', kind: 'graph', title: 'The usual monitoring stack', nodes: [
          { id: 'app', label: 'App /metrics', x: 10, y: 20, tone: 'cyan' },
          { id: 'exp', label: 'Exporters', x: 10, y: 80, tone: 'gray' },
          { id: 'prom', label: 'Prometheus', x: 45, y: 50, tone: 'amber' },
          { id: 'graf', label: 'Grafana', x: 82, y: 18, tone: 'green' },
          { id: 'am', label: 'Alertmanager', x: 70, y: 82, tone: 'violet' },
          { id: 'person', label: 'On-call', x: 95, y: 55, tone: 'red' },
        ], edges: [
          { from: 'prom', to: 'app', label: 'scrape', directed: true },
          { from: 'prom', to: 'exp', label: 'scrape', directed: true },
          { from: 'graf', to: 'prom', label: 'query', directed: true },
          { from: 'prom', to: 'am', label: 'firing alerts', directed: true },
          { from: 'am', to: 'person', label: 'page or ticket', directed: true },
        ] },
        { t: 'p', text: 'An **exporter** translates something that does not speak Prometheus: `node_exporter` for Linux machines, others for databases. `kube-state-metrics` reports the state of Kubernetes objects.' },
        { t: 'table', title: 'Metric types', head: ['Type', 'Behaviour', 'Example', 'Query with'], rows: [
          ['Counter', 'Only goes up (resets on restart)', '`http_requests_total`', '`rate()` or `increase()`'],
          ['Gauge', 'Goes up and down', '`queue_depth`', 'Value directly, `max_over_time()`'],
          ['Histogram', 'Counts observations into buckets', '`http_request_duration_seconds`', '`histogram_quantile()`'],
          ['Summary', 'Client calculates quantiles', '`rpc_duration_seconds`', 'Cannot be combined across pods'],
        ] },
        { t: 'code', lang: 'text', title: 'What /metrics looks like', code: `# HELP http_requests_total Requests handled.
# TYPE http_requests_total counter
http_requests_total{method="GET",route="/orders",status="200"} 10432
http_requests_total{method="POST",route="/orders",status="500"} 7
http_request_duration_seconds_bucket{route="/orders",le="0.1"} 9100
http_request_duration_seconds_bucket{route="/orders",le="0.5"} 10300
http_request_duration_seconds_bucket{route="/orders",le="+Inf"} 10439`,
          notes: [
            { line: 3, text: 'A name plus labels identifies one time series. The number is the running total.' },
            { line: 5, text: 'le means "less than or equal": 9100 requests took at most 0.1 seconds.' },
            { line: 7, text: 'Buckets are cumulative, so +Inf equals the total count.' },
          ] },
        { t: 'callout', kind: 'mistake', title: 'Cardinality explosion', text: 'Every unique combination of label values is a new series. A label holding a user id, email or full URL can create millions and bring Prometheus down. Labels are for small, bounded sets.' },
        { t: 'hand', text: 'Use the route template (/orders/:id) as the label, never the real path. This one habit saves a surprising number of weekends.' },
        { t: 'quiz', q: 'Which label is the most dangerous to add to a request counter?', options: ['method', 'status', 'region', 'user_id'], answer: 3, why: 'user_id is unbounded, so it creates a series per user. The others take a small, fixed set of values.' },
        { t: 'analogy', title: 'A meter reader on a round', text: 'Prometheus walks a round every few seconds and reads each meter. A counter is the electricity meter that only climbs, so you care how fast it climbs. A gauge is the thermometer. A meter that cannot be read is itself news.' },
        { t: 'diagram', kind: 'seq', title: 'One scrape and what follows', actors: ['Prometheus', 'app', 'Alertmanager', 'on-call'], messages: [
          { from: 0, to: 1, text: 'GET /metrics (every 30s)' },
          { from: 1, to: 0, text: 'current values as text', dashed: true },
          { from: 0, to: 0, text: 'store samples with a timestamp' },
          { from: 0, to: 0, text: 'evaluate rules' },
          { from: 0, to: 2, text: 'alert firing' },
          { from: 2, to: 3, text: 'one grouped notification' },
        ] },
        { t: 'h3', text: 'Making your app expose metrics' },
        { t: 'code', lang: 'python', title: 'A counter and a histogram', code: `from prometheus_client import Counter, Histogram, start_http_server

REQUESTS = Counter("http_requests", "Requests handled.", ["route", "status"])
DURATION = Histogram("http_request_duration_seconds", "Request time.", ["route"])

start_http_server(8000)

def handle_orders():
    with DURATION.labels(route="/orders").time():
        REQUESTS.labels(route="/orders", status="200").inc()`, notes: [
          { line: 1, text: 'The official Python client library. Install it with pip.' },
          { line: 3, text: 'The library adds _total to counter names, so this appears as http_requests_total.' },
          { line: 6, text: 'Serves /metrics on port 8000 in a background thread. A real server keeps running after this.' },
          { line: 9, text: 'Times the block and puts it into a bucket.' },
          { line: 10, text: 'Add one for this combination of labels.' },
        ] },
        { t: 'h', text: 'PromQL that earns its keep' },
        { t: 'p', text: 'For services, remember **RED**: Rate, Errors, Duration. For machines and resources, **USE**: Utilisation, Saturation, Errors.' },
        { t: 'code', lang: 'promql', title: 'RED for one service', code: `sum by (route) (rate(http_requests_total{job="orders"}[5m]))

sum(rate(http_requests_total{job="orders",status=~"5.."}[5m]))
/
sum(rate(http_requests_total{job="orders"}[5m]))

histogram_quantile(
  0.95,
  sum by (le) (rate(http_request_duration_seconds_bucket{job="orders"}[5m]))
)`,
          notes: [
            { line: 1, text: 'Requests per second for each route, averaged over five minutes.' },
            { line: 3, text: 'A regular expression: every status from 500 to 599.' },
            { line: 5, text: 'Errors divided by all requests gives the error ratio.' },
            { line: 8, text: 'The 95th percentile: 95 percent of requests were at least this fast.' },
            { line: 9, text: 'Keep the le label when summing, or the quantile cannot be calculated. Apply rate first, then sum.' },
          ] },
        { t: 'p', text: 'Prefer percentiles to averages. An average of 200 ms can hide one user in twenty waiting five seconds. Newer **native histograms** give finer resolution with less bucket planning; you will still meet classic buckets everywhere.' },
        { t: 'h3', text: 'Walkthrough: what rate() actually computes' },
        { t: 'p', text: 'Prometheus scraped a counter once a minute and saw these totals. Note the restart.' },
        { t: 'diagram', kind: 'cells', title: 'Samples of http_requests_total', caption: 'At minute 3 the process restarted and counted from zero again.', rows: [
          { label: 'minute', cells: ['0', '1', '2', '3', '4'] },
          { label: 'value', cells: ['100', '160', '220', '30', '90'], highlight: [3] },
          { label: 'increase', cells: ['-', '60', '60', '30', '60'] },
        ] },
        { t: 'p', text: 'A counter that goes down is treated as a reset, so the increase there is 30, not minus 190. The total increase is 60 + 60 + 30 + 60 = 210 over 240 seconds, which is about 0.9 requests per second. The real function also extrapolates to the edges of the window, so results differ slightly. This is why you never subtract counter values by hand.' },
        { t: 'table', title: 'Reading a percentile from buckets', head: ['Bucket', 'Requests at or under', 'Share of 10439'], rows: [['`le="0.1"`', '9100', '87.2%'], ['`le="0.5"`', '10300', '98.7%'], ['`le="+Inf"`', '10439', '100%']] },
        { t: 'p', text: 'The 95th percentile falls between 0.1 and 0.5 seconds. Prometheus estimates a point inside that bucket, here about 0.37 seconds. Put bucket edges near the targets you care about, or the estimate is coarse.' },
        { t: 'h', text: 'Alerts' },
        { t: 'code', lang: 'yaml', title: 'orders-rules.yml', code: `groups:
  - name: orders
    rules:
      - record: job:http_errors:ratio_rate5m
        expr: |
          sum by (job) (rate(http_requests_total{status=~"5.."}[5m]))
          /
          sum by (job) (rate(http_requests_total[5m]))
      - alert: OrdersHighErrorRatio
        expr: job:http_errors:ratio_rate5m{job="orders"} > 0.05
        for: 10m
        labels:
          severity: page
        annotations:
          summary: "More than 5% of order requests are failing"
          runbook_url: https://wiki.example.com/runbooks/orders-errors`,
          notes: [
            { line: 4, text: 'A recording rule computes an expensive expression once and saves it under a new name.' },
            { line: 10, text: 'The condition. Any series it returns becomes a pending alert.' },
            { line: 11, text: 'It must stay true for ten minutes before firing, which ignores brief blips.' },
            { line: 13, text: 'Alertmanager routes on labels: page wakes someone, ticket can wait.' },
            { line: 16, text: 'Every page should say what to do next.' },
          ] },
        { t: 'table', title: 'What Alertmanager adds', head: ['Feature', 'Why it matters'], rows: [
          ['Grouping', 'One notification for 50 failing pods instead of 50'],
          ['Routing', 'Send database alerts to the database team'],
          ['Inhibition', 'Mute service alerts while the whole cluster alert is firing'],
          ['Silences', 'Quieten known noise during planned work, with an end time'],
        ] },
        { t: 'h3', text: 'What deserves a page' },
        { t: 'p', text: 'Start from the **four golden signals**: latency, traffic, errors and saturation. Then separate **symptoms** from **causes**. Users feel symptoms, such as failed checkouts or slow pages. High CPU is only a possible cause, and a busy machine that serves everyone quickly is doing its job.' },
        { t: 'compare', left: { title: 'Poor page', tone: 'bad', items: ['CPU above 80% on one pod', 'One pod restarted once', 'Disk at 70% and growing slowly'] }, right: { title: 'Good page', tone: 'good', items: ['Checkout error ratio far above normal', '95th percentile latency breaking the target for ten minutes', 'Disk predicted to be full within a few hours'] } },
        { t: 'p', text: 'Also alert when data goes **missing**. If every pod disappears, an error ratio returns nothing at all and stays silent. Use `up == 0` for failing targets and `absent()` for a series that should exist. Finally, something outside the cluster should check that monitoring itself is alive, often with an always-firing "watchdog" alert whose silence raises the alarm.' },
        { t: 'h', text: 'Wiring it up in Kubernetes' },
        { t: 'p', text: 'The `kube-prometheus-stack` Helm chart installs Prometheus, Alertmanager, Grafana and exporters. With its operator, you declare what to scrape using a **ServiceMonitor**.' },
        { t: 'code', lang: 'yaml', title: 'servicemonitor.yaml', code: `apiVersion: monitoring.coreos.com/v1
kind: ServiceMonitor
metadata:
  name: orders
  namespace: shop
  labels:
    release: monitoring
spec:
  selector:
    matchLabels: { app: orders }
  endpoints:
    - port: http
      path: /metrics
      interval: 30s`,
          notes: [
            { line: 7, text: 'The chart by default picks up monitors labelled with its release name. A missing label is why a target never appears.' },
            { line: 10, text: 'Matches labels on the Service object, not on the pods.' },
            { line: 12, text: 'The name of the Service port.' },
          ] },
        { t: 'hand', text: 'A good Grafana dashboard answers "are users hurting?" in the top row. CPU graphs go lower down, for finding out why.' },
        { t: 'quiz', q: 'A counter named http_requests_total shows 1,200,000. Which expression gives requests per second over the last five minutes?', options: ['rate(http_requests_total[5m])', 'http_requests_total / 300', 'avg(http_requests_total)', 'sum(http_requests_total)'], answer: 0, why: 'rate() measures the per-second increase over the window and handles counter resets.' },
        { t: 'table', title: 'Monitoring problems: symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['Target missing from Prometheus', 'ServiceMonitor labels or selector do not match', 'Check the Targets page and labels'],
          ['Target `DOWN`', 'Wrong port or path, or a NetworkPolicy', 'Curl `/metrics` from inside the cluster'],
          ['Graph is empty', 'Metric name or label typo', 'Type the bare name in the expression box first'],
          ['Alert never fires', 'The `for` time is longer than the spike, or no data', 'Check the rule page; add `absent()`'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Install `prometheus-client` in a scratch environment if you can, call `handle_orders()` three times, keep the script running with `input()`, and open `http://localhost:8000/metrics`. A correct result shows `http_requests_total{route="/orders",status="200"} 3.0` and a `_count` of 3 for the histogram.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'Why does Prometheus pull instead of push?', a: 'The server controls load and knows the expected targets, so a failed scrape itself signals a problem (the up metric). Short-lived batch jobs are the exception and may use the Pushgateway.' },
          { q: 'Counter or gauge for the number of active connections?', a: 'A gauge, because it rises and falls. Use a counter for things that only accumulate, such as total connections opened.' },
          { q: 'How do you reduce alert fatigue?', a: 'Page only on user-visible symptoms that need action now, route the rest to tickets, group and inhibit, add a for duration, link a runbook and delete alerts that never lead to action.' },
          { q: 'How do you keep metrics for a year?', a: 'A single Prometheus is built for local, shorter retention. Send data to long-term systems such as Thanos or Mimir, or a managed service, often with downsampling.' },
        ] },
        { t: 'keypoints', items: [
          'Prometheus scrapes, stores, evaluates rules; Alertmanager notifies; Grafana draws.',
          'Counters need `rate()`; histograms need `le` for quantiles.',
          'Keep label values bounded.',
          'Alert on symptoms with a runbook.',
          'RED for services, USE for resources.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 12
    {
      id: 'logs-traces-slos-incidents', title: 'Logs, traces, SLOs and incident response', minutes: 22, part: 'Part 4 · Ship and operate',
      summary: 'Follow one request across services, decide how reliable is reliable enough, and stay calm when it breaks.',
      blocks: [
        { t: 'h', text: 'Three signals, one story' },
        { t: 'table', title: 'What each signal answers', head: ['Signal', 'Question', 'Cost driver', 'Common tools'], rows: [
          ['Metrics', 'Is something wrong, and how much?', 'Number of series', 'Prometheus, Mimir'],
          ['Logs', 'What exactly happened?', 'Volume of text', 'Loki, Elasticsearch, cloud logging'],
          ['Traces', 'Where in the chain was it slow or broken?', 'Number of spans kept', 'Tempo, Jaeger, vendor tools'],
        ] },
        { t: 'p', text: 'In a cluster, applications write logs to standard output, and an agent on each node ships them away, because pod files vanish. For Loki that agent is usually **Grafana Alloy** or an OpenTelemetry Collector. Older guides use Promtail, which reached end of life in March 2026.' },
        { t: 'p', text: 'A **trace** follows one request. Each step is a **span** with a start and duration, and the services pass a trace id along in request headers.' },
        { t: 'diagram', kind: 'tree', title: 'One slow checkout, as a trace', root: { label: 'POST /checkout', sub: '2.4 s total', tone: 'violet', children: [
          { label: 'auth service', sub: '40 ms', tone: 'green' },
          { label: 'orders service', sub: '2.3 s', tone: 'amber', children: [
            { label: 'insert order', sub: '25 ms', tone: 'green' },
            { label: 'payment API call', sub: '2.2 s', tone: 'red' },
          ] },
        ] } },
        { t: 'p', text: '**OpenTelemetry** is the vendor-neutral standard for producing all three. Your code uses its libraries, and a **Collector** receives, processes and forwards the data, so you can change backends without rewriting the application.' },
        { t: 'code', lang: 'yaml', title: 'otel-collector.yaml', code: `receivers:
  otlp:
    protocols:
      grpc: { endpoint: 0.0.0.0:4317 }
      http: { endpoint: 0.0.0.0:4318 }
processors:
  memory_limiter:
    check_interval: 1s
    limit_percentage: 80
  batch: {}
exporters:
  otlp_grpc:
    endpoint: tempo.observability:4317
    tls: { insecure: true }
  otlp_http:
    endpoint: http://loki.observability:3100/otlp
service:
  pipelines:
    traces:
      receivers: [otlp]
      processors: [memory_limiter, batch]
      exporters: [otlp_grpc]
    logs:
      receivers: [otlp]
      processors: [memory_limiter, batch]
      exporters: [otlp_http]`,
          notes: [
            { line: 2, text: 'OTLP is the OpenTelemetry protocol. Applications send here.' },
            { line: 7, text: 'Put first in the pipeline: it pushes back before the Collector runs out of memory.' },
            { line: 12, text: 'The newer name of the gRPC exporter. Older files say otlp, which still works as a deprecated alias.' },
            { line: 14, text: 'Plain text is acceptable only inside a trusted network. Use TLS across networks.' },
            { line: 18, text: 'Declaring a component does nothing until a pipeline uses it.' },
          ] },
        { t: 'hand', text: 'Put the trace id in every log line. Then you can jump from one error message to the whole journey of that request. It feels like cheating.' },
        { t: 'h3', text: 'Logs a machine can search' },
        { t: 'p', text: 'Write one JSON object per line with consistent field names: time, level, service, message, `trace_id`. Loki indexes only labels such as namespace and app, not the whole text, so the same cardinality rule as for metrics applies: ids belong inside the line, never in a label. Remove passwords, tokens and personal data before they are stored.' },
        { t: 'code', lang: 'logql', title: 'From noise to the failing request', code: `{namespace="shop", app="orders"} | json | level="error"

sum by (app) (count_over_time({namespace="shop"} |= "timeout" [5m]))`,
          notes: [
            { line: 1, text: 'Labels in braces pick the streams, then the line is parsed as JSON and filtered by a field.' },
            { line: 3, text: 'Turns log lines into a number: how many mention timeout, per application, in five minutes.' },
          ] },
        { t: 'analogy', title: 'Tracking a courier parcel', text: 'A metric says "deliveries are late today". A trace is the tracking page of one parcel, showing the hours it sat at each depot. A log is the note a worker wrote at the depot: "label unreadable". An error budget is the number of late parcels you have agreed you can live with this month.' },
        { t: 'diagram', kind: 'seq', title: 'How the trace id travels', caption: 'traceparent is the standard header. Every service reports its spans with the same trace id, and the backend joins them.', actors: ['browser', 'gateway', 'orders', 'payment API'], messages: [
          { from: 0, to: 1, text: 'POST /checkout' },
          { from: 1, to: 2, text: 'traceparent: id abc, span 1' },
          { from: 2, to: 3, text: 'traceparent: id abc, span 2' },
          { from: 3, to: 2, text: 'response after 2.2 s', dashed: true },
          { from: 2, to: 1, text: 'response', dashed: true },
          { from: 1, to: 0, text: 'response', dashed: true },
        ] },
        { t: 'h', text: 'SLI, SLO, SLA and the error budget' },
        { t: 'table', head: ['Term', 'Meaning', 'Example'], rows: [
          ['SLI (indicator)', 'The measured number', 'Share of checkout requests that succeed in under 1 s'],
          ['SLO (objective)', 'Your internal target for it', '99.9% over 30 days'],
          ['SLA (agreement)', 'A contract with consequences', 'Credit if below 99.5%'],
          ['Error budget', 'What the SLO lets you spend', '0.1% of requests may fail'],
        ] },
        { t: 'p', text: 'At 99.9% over 30 days, a total outage budget is about 43 minutes. While budget remains, ship features. When it is gone, the agreed policy shifts effort to reliability. This turns an argument between speed and safety into arithmetic.' },
        { t: 'diagram', kind: 'cells', title: 'Full downtime allowed in 30 days', rows: [
          { label: 'SLO', cells: ['99%', '99.5%', '99.9%', '99.95%', '99.99%'], highlight: [2] },
          { label: 'Budget', cells: ['7 h 12 m', '3 h 36 m', '43 m', '22 m', '4 m'] },
        ] },
        { t: 'quiz', q: 'A service has a 99.9% success SLO over a period with 2,000,000 requests. How many failed requests fit in the error budget?', options: ['200', '20,000', '2,000', '999'], answer: 2, why: 'The budget is 0.1% of 2,000,000, which is 2,000.' },
        { t: 'h', text: 'Alert on burn rate' },
        { t: 'p', text: '**Burn rate** says how fast you are spending the budget. At 1 you use exactly all of it by the end of the window; at 14.4, about 2% disappears in one hour. The usual recipe checks a long window and a short one together, so alerts are both meaningful and quick to clear.' },
        { t: 'code', lang: 'yaml', title: 'Fast burn page for a 99.9% SLO', code: `- alert: CheckoutFastBurn
  expr: |
    job:http_errors:ratio_rate1h{job="checkout"} > (14.4 * 0.001)
    and
    job:http_errors:ratio_rate5m{job="checkout"} > (14.4 * 0.001)
  labels:
    severity: page`,
          notes: [
            { line: 3, text: '0.001 is the budget ratio of a 99.9% SLO. These are recording rules you define, one per window.' },
            { line: 4, text: 'Both must be true. The short window makes the alert stop soon after the problem does.' },
            { line: 7, text: 'Add a slower pair (6 h and 30 m at burn rate 6) for paging, and 3 days with 6 h at rate 1 for a ticket.' },
          ] },
        { t: 'h3', text: 'Walkthrough: one month of an error budget' },
        { t: 'p', text: 'The checkout SLO is 99.9 percent of 3,000,000 requests, so the budget is 3,000 failures.' },
        { t: 'table', title: 'Spending the budget', head: ['When', 'Event', 'Failures', 'Budget left', 'Policy'], rows: [
          ['Day 3', 'Normal background errors', '300', '2,700', 'Ship as usual'],
          ['Day 9', 'Bad release, rolled back in 10 min', '1,800', '900', 'Review the release process'],
          ['Day 17', 'Payment provider blip', '700', '200', 'Slow down risky changes'],
          ['Day 24', 'Another failed release', '400', '-200', 'SLO missed: reliability work first'],
        ] },
        { t: 'p', text: 'Now the burn rate. If 1.44 percent of requests are failing, that is 14.4 times the allowed 0.1 percent. A 30 day window has 720 hours, so at this speed the whole budget lasts 720 / 14.4 = 50 hours, and one hour uses 2 percent of it.' },
        { t: 'h', text: 'Running an incident' },
        { t: 'diagram', kind: 'flow', title: 'The path of an incident', direction: 'col', steps: [
          { label: 'Detect', sub: 'alert or user report', tone: 'red' },
          { label: 'Declare and assign roles', sub: 'severity, one commander', tone: 'amber' },
          { label: 'Mitigate', sub: 'roll back, shift traffic, add capacity', tone: 'violet' },
          { label: 'Resolve', sub: 'confirm with the user-facing signal', tone: 'green' },
          { label: 'Review', sub: 'blameless, with owned actions', tone: 'cyan' },
        ] },
        { t: 'table', title: 'Roles that keep order', head: ['Role', 'Does', 'Does not'], rows: [
          ['Incident commander', 'Coordinates, decides, delegates', 'Dive into the terminal'],
          ['Operations lead', 'Investigates and applies changes', 'Answer every stakeholder'],
          ['Communications lead', 'Posts regular updates', 'Guess at causes'],
          ['Scribe', 'Records a timeline', 'Rely on memory afterwards'],
        ] },
        { t: 'hand', text: 'Stop the bleeding first, understand it second. If the deploy was ten minutes before the errors, roll it back now and investigate over coffee.' },
        { t: 'callout', kind: 'tip', title: 'A review worth reading', text: 'Include impact, timeline, how it was detected, what made it possible, what went well and a few actions with an owner and a date. "Be more careful" is not an action.' },
        { t: 'quiz', q: 'Errors spike a few minutes after a release and users cannot pay. What should happen first?', options: ['Find the exact faulty line before touching anything', 'Roll back or otherwise mitigate, keeping evidence for later analysis', 'Schedule a review meeting', 'Raise the SLO target'], answer: 1, why: 'Restoring service comes first. Logs, traces and the diff remain available for root cause analysis.' },
        { t: 'table', title: 'Observability problems', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['Traces are broken into pieces', 'A service does not forward the header', 'Use the OpenTelemetry libraries on every hop, including queues'],
          ['Log search is slow or costly', 'Too much debug output or high-cardinality labels', 'Lower the level; keep ids in the line'],
          ['No logs from a crashed pod', 'Only `kubectl logs` was used, and the pod is gone', 'Ship logs off the node'],
          ['SLO always green while users complain', 'The indicator measures the wrong thing', 'Measure at the user-facing edge'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Pick one action in a project of yours and write an SLI and SLO for it, then the budget for a month of 100,000 requests. A correct answer reads like "99.5 percent of logins succeed within 2 s over 30 days", and the budget is 500 requests.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'Explain SLI, SLO and error budget.', a: 'The SLI is a measurement of user experience, the SLO is the target for it over a window, and the budget is one minus the target. The budget guides how much risk the team may take.' },
          { q: 'Why not aim for 100% availability?', a: 'It is practically unreachable, each extra nine costs far more, users cannot notice beyond a point because their own network fails, and it would stop all change.' },
          { q: 'How do you keep tracing affordable?', a: 'Sample. Head sampling decides at the start of a request. Tail sampling in the Collector decides after seeing the whole trace, so you can keep errors and slow requests.' },
          { q: 'What makes a postmortem blameless?', a: 'It assumes people acted reasonably with the information they had and asks how the system, tooling and process allowed the mistake. Actions change those things.' },
        ] },
        { t: 'keypoints', items: [
          'Metrics detect, traces locate, logs explain.',
          'OpenTelemetry separates instrumentation from the backend.',
          'SLOs turn reliability into a budget you can spend.',
          'Alert on burn rate over a long and a short window.',
          'In incidents: assign roles, mitigate, then learn without blame.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 13
    {
      id: 'devsecops', title: 'DevSecOps: security inside the pipeline', minutes: 21, part: 'Part 5 · Secure and interview',
      summary: 'Scan early, trust nothing by default, sign what you ship and make the cluster refuse what breaks the rules.',
      blocks: [
        { t: 'h', text: 'Security is part of delivery' },
        { t: 'p', text: 'A security review the week before launch finds problems when they are most expensive. **DevSecOps** moves checks into the daily path, automated where possible, so a developer hears about a leaked key in minutes. This is often called **shifting left**. You still need protection at runtime, because no scan finds everything.' },
        { t: 'diagram', kind: 'flow', title: 'Checks along the path', direction: 'row', steps: [
          { label: 'Commit', sub: 'secret scanning', tone: 'violet' },
          { label: 'Pull request', sub: 'code, dependency, IaC scans', tone: 'cyan' },
          { label: 'Build', sub: 'image scan, SBOM, signature', tone: 'amber' },
          { label: 'Admission', sub: 'policy check', tone: 'pink' },
          { label: 'Runtime', sub: 'least privilege, detection', tone: 'green' },
        ] },
        { t: 'table', title: 'Names of the scans', head: ['Name', 'Looks at', 'Example tools'], rows: [
          ['Secret scanning', 'Keys and passwords in Git', 'Gitleaks, GitHub secret scanning'],
          ['SAST', 'Your source code', 'CodeQL, Semgrep'],
          ['SCA', 'Third-party dependencies', 'Dependabot, Renovate, OSV-Scanner'],
          ['IaC scanning', 'Terraform and manifests', 'Trivy, Checkov'],
          ['Image scanning', 'Packages inside a container image', 'Trivy, Grype'],
          ['DAST', 'The running application from outside', 'OWASP ZAP'],
        ] },
        { t: 'code', lang: 'bash', title: 'Run the checks locally or in CI', code: `gitleaks git --redact .
trivy config --severity HIGH,CRITICAL --exit-code 1 ./infra
trivy image --severity HIGH,CRITICAL --ignore-unfixed --exit-code 1 registry.example.com/orders:1.9.0
trivy image --format cyclonedx --output orders.sbom.json registry.example.com/orders:1.9.0`,
          notes: [
            { line: 1, text: 'Searches Git history for secrets and hides the values in output.' },
            { line: 2, text: 'Finds risky settings such as public buckets. Exit code 1 fails the pipeline.' },
            { line: 3, text: 'Block only on serious issues that have a fix, or teams learn to ignore the gate.' },
            { line: 4, text: 'An SBOM (software bill of materials) lists what is inside, so you can answer "are we affected?" quickly.' },
          ] },
        { t: 'callout', kind: 'warn', title: 'A leaked secret is spent', text: 'Deleting the line or rewriting history is not enough. **Rotate** the credential first, check the access logs, then clean up.' },
        { t: 'hand', text: 'Security tools are code with access to your secrets. In March 2026 attackers moved the version tags of the Trivy GitHub Action to malicious commits. Pipelines pinned to a verified commit SHA were far better off.' },
        { t: 'analogy', title: 'Airport security', text: 'Bags are scanned on the way in, passports checked at the gate and cameras keep watching inside. No single check is trusted alone. Signing an image is the tamper seal on a sealed bag, and admission control is the officer who turns away a bag without one.' },
        { t: 'table', title: 'Where each check should fail the build', head: ['Finding', 'Where it is caught', 'Block?'], rows: [
          ['A cloud key in a commit', 'Before push, and in CI', 'Always'],
          ['SQL built by joining strings', 'SAST on the pull request', 'When new and serious'],
          ['A vulnerable library', 'SCA', 'When serious and fixable'],
          ['A public storage bucket in Terraform', 'IaC scan', 'Yes'],
          ['An unsigned image', 'Admission', 'Yes, after a warning period'],
        ] },
        { t: 'code', lang: 'yaml', title: 'The checks as pipeline steps', code: `- name: Secrets
  run: gitleaks git --redact .
- name: Infrastructure
  run: trivy config --severity HIGH,CRITICAL --exit-code 1 ./infra
- name: Image
  run: trivy image --severity HIGH,CRITICAL --ignore-unfixed --exit-code 1 "$IMAGE"`, notes: [
          { line: 2, text: 'Needs the full history: check out with fetch-depth: 0.' },
          { line: 6, text: 'IMAGE is the one just built. A non-zero exit stops the job before anything is pushed or deployed. The tools must be installed in earlier steps, from pinned versions.' },
        ] },
        { t: 'diagram', kind: 'graph', title: 'Who can attack what you ship', nodes: [
          { id: 'd', label: 'dependencies', x: 10, y: 20, tone: 'violet' },
          { id: 'a', label: 'pipeline actions', x: 10, y: 80, tone: 'cyan' },
          { id: 'b', label: 'build', x: 45, y: 50, tone: 'amber' },
          { id: 'r', label: 'registry', x: 72, y: 50, tone: 'green' },
          { id: 'c', label: 'cluster', x: 94, y: 50, tone: 'pink' },
        ], edges: [
          { from: 'd', to: 'b', label: 'pin and scan', directed: true },
          { from: 'a', to: 'b', label: 'pin by SHA', directed: true },
          { from: 'b', to: 'r', label: 'sign', directed: true },
          { from: 'r', to: 'c', label: 'verify', directed: true },
        ] },
        { t: 'h', text: 'Supply chain: prove what you ship' },
        { t: 'p', text: 'An attacker who cannot break your app may break something you build it from. Defences: pin dependencies and base images by digest, update them deliberately, keep build permissions small, and **sign** artifacts with **provenance**, a signed statement of where and how they were built.' },
        { t: 'code', lang: 'bash', title: 'Sign and verify with Sigstore cosign', code: `IMAGE="registry.example.com/orders@sha256:$DIGEST"
cosign sign --yes "$IMAGE"
cosign verify --certificate-identity "https://github.com/acme/shop/.github/workflows/release.yml@refs/heads/main" --certificate-oidc-issuer "https://token.actions.githubusercontent.com" "$IMAGE"`,
          notes: [
            { line: 1, text: 'Sign the digest, never a tag, because tags can be moved.' },
            { line: 2, text: 'Keyless signing in CI uses the workflow OIDC identity, so there is no private key to leak. It records an entry in a public log.' },
            { line: 3, text: 'Verification states who must have signed. "Signed by someone" proves nothing.' },
          ] },
        { t: 'quiz', q: 'A cloud access key was committed to a repository and removed in the next commit. What is the first thing to do?', options: ['Nothing, it is removed', 'Make the repository private', 'Revoke or rotate the key', 'Squash the two commits'], answer: 2, why: 'The value remains in history and may already be copied. Only revoking it ends the risk.' },
        { t: 'h3', text: 'Triage, or the report nobody reads' },
        { t: 'p', text: 'The first scan of an old project can return hundreds of findings. Do not block everything on day one. Record the current state, stop **new** serious problems, then work down the backlog by real risk: is it reachable from outside, is it being exploited, is there a fix? A smaller base image often removes many findings at once.' },
        { t: 'table', title: 'Deciding what to do with a finding', head: ['Situation', 'Action'], rows: [
          ['Actively exploited and exposed', 'Treat as an incident and patch now'],
          ['Serious, fix available', 'Patch within an agreed number of days'],
          ['Serious, no fix yet', 'Reduce exposure, record it, recheck on a date'],
          ['Not reachable or false positive', 'Document the reason and set an expiry on the exception'],
        ] },
        { t: 'h3', text: 'Walkthrough: a vulnerable library is announced' },
        { t: 'steps', items: [
          { title: 'Inventory', text: 'Search the stored SBOMs for the library and version. Two services match.' },
          { title: 'Exposure', text: 'One is public, one runs a nightly job. The public one goes first.' },
          { title: 'Fix', text: 'Update the dependency, build, scan, sign, release by canary.' },
          { title: 'Check for abuse', text: 'Search logs since the weakness became known.' },
          { title: 'Close', text: 'Patch the job, record the timeline, and add the check that would have flagged it.' },
        ] },
        { t: 'diagram', kind: 'flow', title: 'Admission: the last gate', steps: [
          { label: 'kubectl apply', tone: 'violet' },
          { label: 'authentication', sub: 'who are you', tone: 'cyan' },
          { label: 'authorisation', sub: 'may you', tone: 'amber' },
          { label: 'admission', sub: 'is this object allowed', tone: 'green' },
          { label: 'stored', sub: 'and then run', tone: 'pink' },
        ] },
        { t: 'h', text: 'Least privilege in the cluster' },
        { t: 'code', lang: 'yaml', title: 'A hardened namespace and pod', code: `apiVersion: v1
kind: Namespace
metadata:
  name: shop
  labels:
    pod-security.kubernetes.io/enforce: restricted
---
apiVersion: v1
kind: Pod
metadata:
  name: orders-hardened
  namespace: shop
spec:
  automountServiceAccountToken: false
  securityContext:
    runAsNonRoot: true
    runAsUser: 10001
    seccompProfile: { type: RuntimeDefault }
  containers:
    - name: app
      image: registry.example.com/orders:1.9.0
      securityContext:
        allowPrivilegeEscalation: false
        readOnlyRootFilesystem: true
        capabilities:
          drop: [ALL]`,
          notes: [
            { line: 6, text: 'Pod Security Admission rejects pods that do not meet the restricted standard.' },
            { line: 14, text: 'An app that never calls the Kubernetes API needs no token to steal.' },
            { line: 16, text: 'Refuse to start as root.' },
            { line: 18, text: 'Limits which kernel calls the process may make.' },
            { line: 24, text: 'An attacker cannot easily write new tools into the container. Mount an emptyDir for temporary files.' },
            { line: 26, text: 'Remove all extra Linux powers; add back only what is proven necessary.' },
          ] },
        { t: 'p', text: 'For your own rules, Kubernetes has a built-in **ValidatingAdmissionPolicy** that checks objects with CEL, a small expression language. **Kyverno** and **OPA Gatekeeper** go further, for example verifying image signatures.' },
        { t: 'code', lang: 'yaml', title: 'Only images from our registry', code: `apiVersion: admissionregistration.k8s.io/v1
kind: ValidatingAdmissionPolicy
metadata:
  name: trusted-registry
spec:
  failurePolicy: Fail
  matchConstraints:
    resourceRules:
      - apiGroups: [""]
        apiVersions: ["v1"]
        operations: ["CREATE", "UPDATE"]
        resources: ["pods"]
  validations:
    - expression: "object.spec.containers.all(c, c.image.startsWith('registry.example.com/'))"
      message: "Images must come from registry.example.com"
---
apiVersion: admissionregistration.k8s.io/v1
kind: ValidatingAdmissionPolicyBinding
metadata:
  name: trusted-registry
spec:
  policyName: trusted-registry
  validationActions: [Deny]
  matchResources:
    namespaceSelector:
      matchLabels: { kubernetes.io/metadata.name: shop }`,
          notes: [
            { line: 14, text: 'Must be true for the request to pass. A complete policy also covers initContainers and ephemeral containers.' },
            { line: 18, text: 'A policy does nothing until a binding applies it.' },
            { line: 23, text: 'Start with Warn or Audit to learn what would break, then switch to Deny.' },
          ] },
        { t: 'hand', text: 'Roll out new security gates in warning mode first. A policy that blocks every deploy on a Friday gets switched off, and rarely switched on again.' },
        { t: 'table', title: 'Least privilege checklist', head: ['Where', 'Do this'], rows: [
          ['People', 'Single sign-on, multi-factor login, temporary elevation'],
          ['Pipelines', 'OIDC roles scoped to one repository, minimal token permissions'],
          ['Workloads', 'Own ServiceAccount, workload identity instead of stored cloud keys'],
          ['Network', 'Default deny, then allow what is needed'],
          ['Data', 'Encryption at rest and in transit, tested backups'],
        ] },
        { t: 'quiz', q: 'Which setting stops a container process from gaining more privileges than its parent?', options: ['imagePullPolicy: Always', 'allowPrivilegeEscalation: false', 'restartPolicy: Never', 'revisionHistoryLimit: 0'], answer: 1, why: 'allowPrivilegeEscalation false blocks escalation, for example through setuid programs. The others are unrelated to privileges.' },
        { t: 'table', title: 'Security gate problems', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['Pod rejected: `violates PodSecurity`', 'A required restricted setting is missing', 'The message names the field; add it'],
          ['App crashes with `read-only file system`', 'It writes to the container disk', 'Mount an `emptyDir` at that path'],
          ['Teams bypass the scanner', 'Too many unfixable findings', '`--ignore-unfixed`, a baseline, expiring exceptions'],
          ['Verification fails after renaming the workflow', 'The signer identity changed', 'Update the expected identity deliberately'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'In a scratch Git repository, commit a file containing `-----BEGIN RSA PRIVATE KEY-----` followed by two or three long lines of random letters and the matching END line, delete it in a second commit, and run `gitleaks git --redact .` if gitleaks is installed. A correct result reports the finding in the first commit, which proves that deleting did not remove it. Never use a real key.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'How would you add security to an existing CI/CD pipeline?', a: 'Start with secret scanning and dependency updates, add image and IaC scanning with a sensible threshold, move to OIDC, pin actions, produce an SBOM and signature, then enforce at admission. Introduce gates gradually.' },
          { q: 'A critical vulnerability is announced in a popular library. What do you do?', a: 'Use SBOMs to find affected images, judge exposure, patch and rebuild, deploy through the normal pipeline, add a temporary mitigation if needed, and look for signs of exploitation.' },
          { q: 'What is the difference between scanning and admission control?', a: 'Scanning reports problems in code or artifacts. Admission control sits in the API request path and can refuse an object from entering the cluster.' },
        ] },
        { t: 'keypoints', items: [
          'Automate checks early, and keep runtime defences too.',
          'Rotate leaked secrets; deleting is not enough.',
          'Pin by digest or SHA, produce an SBOM, sign and verify identity.',
          'Run pods as non-root with the restricted standard.',
          'Enforce rules at admission, starting in warning mode.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 14
    {
      id: 'devops-interview-scenarios', title: 'Interview and troubleshooting scenarios', minutes: 23, part: 'Part 5 · Secure and interview',
      summary: 'A method for any broken system, worked scenarios, and the way strong candidates talk through them.',
      blocks: [
        { t: 'h', text: 'What the interviewer is scoring' },
        { t: 'p', text: 'In a troubleshooting round you rarely need the exact answer. You are scored on method: do you ask what changed, limit the impact, test one idea at a time and say your reasoning aloud? Guessing five fixes at once is the quickest way to fail.' },
        { t: 'diagram', kind: 'flow', title: 'A method for any outage', direction: 'col', steps: [
          { label: 'Scope', sub: 'who is affected, since when, how badly', tone: 'violet' },
          { label: 'What changed?', sub: 'deploys, config, infrastructure, traffic, certificates', tone: 'amber' },
          { label: 'Mitigate', sub: 'rollback or reroute if a safe option exists', tone: 'red' },
          { label: 'Split the path', sub: 'DNS, load balancer, gateway, Service, pod, dependency', tone: 'cyan' },
          { label: 'Verify and record', sub: 'user signal recovers, write it down', tone: 'green' },
        ] },
        { t: 'callout', kind: 'interview', title: 'Say it out loud', text: '"First I want to know the scope. Then I would check what was deployed recently, because a rollback is cheap. While that runs, I would look at error rate by version."' },
        { t: 'h', text: 'Scenario 1: 502 and 503 after a deploy' },
        { t: 'p', text: 'A 502 means the proxy got a bad or no response from the backend. A 503 often means there is no healthy backend at all. After a deploy, suspect the new pods.' },
        { t: 'code', lang: 'bash', title: 'Narrow it in one minute', code: `kubectl rollout status deployment/orders -n shop --timeout=30s
kubectl get pods -n shop -l app=orders
kubectl get endpointslices -n shop -l kubernetes.io/service-name=orders
kubectl logs -n shop deploy/orders --since=10m | tail -n 50
kubectl get httproute orders -n shop -o yaml`,
          notes: [
            { line: 1, text: 'Is the rollout stuck waiting for new pods to become Ready?' },
            { line: 3, text: 'No ready addresses explains a 503. Look at readiness and labels.' },
            { line: 4, text: 'Reads from one pod of the Deployment. Check others when behaviour differs.' },
            { line: 5, text: 'Read status.conditions: was the route accepted and the backend resolved?' },
          ] },
        { t: 'hand', text: '502 only during rollouts, then fine? Think about shutdown: the app exits before the load balancer stops sending. Handle SIGTERM and add a short preStop pause.' },
        { t: 'analogy', title: 'A mechanic with a strange noise', text: 'A good mechanic asks when it started and what was done to the car, then listens at one place after another. They do not replace the engine to see whether the noise stops.' },
        { t: 'h3', text: 'Scenario 1, played out' },
        { t: 'code', lang: 'text', title: 'What the commands showed', code: `$ kubectl get pods -n shop -l app=orders
orders-6c9d-4kq2m   1/1   Running   0   2d
orders-6c9d-8htzn   1/1   Running   0   2d
orders-75f4-xk7rl   0/1   Running   0   6m

$ kubectl logs -n shop orders-75f4-xk7rl --tail=1
readiness: cannot connect to postgres: password authentication failed`, notes: [
          { line: 4, text: 'Running but 0/1: the process is alive, readiness fails. The new version.' },
          { line: 7, text: 'The cause: a wrong or missing credential in the new release. Ask the pod by name, since deploy/orders might pick an old one.' },
        ] },
        { t: 'p', text: 'The two old pods still serve, because the readiness probe kept the broken one out of the Service. Roll back to clear the stuck rollout, then fix the Secret. If users had seen 503s, it would mean no old pods were left, which points at the rollout settings.' },
        { t: 'h', text: 'Scenario 2: latency climbed, nothing was deployed' },
        { t: 'table', title: 'Candidates and how to test each', head: ['Suspect', 'Evidence to look for'], rows: [
          ['Traffic growth', 'Request rate up, replicas at HPA maximum'],
          ['CPU throttling', '`container_cpu_cfs_throttled_periods_total` rising, CPU limit set'],
          ['Slow dependency', 'Traces show time inside one downstream call'],
          ['Connection pool exhausted', 'Waiting time for a database connection, many idle-in-transaction sessions'],
          ['Noisy neighbour or bad node', 'Only pods on one node are slow'],
          ['DNS trouble', 'Slow or failing lookups, CoreDNS errors'],
        ] },
        { t: 'diagram', kind: 'seq', title: 'Scenario 2, as a trace', caption: 'The database is fast. The wait is inside the app: its connection pool is exhausted.', actors: ['gateway', 'orders', 'database'], messages: [
          { from: 0, to: 1, text: 'GET /orders' },
          { from: 1, to: 1, text: 'waits 4.8 s for a free connection' },
          { from: 1, to: 2, text: 'query' },
          { from: 2, to: 1, text: '20 ms', dashed: true },
          { from: 1, to: 0, text: 'response after 4.9 s', dashed: true },
        ] },
        { t: 'h', text: 'Scenario 3: the disk filled up' },
        { t: 'code', lang: 'bash', title: 'On the affected Linux machine', code: `df -h
df -i
sudo du -xh /var --max-depth=2 | sort -h | tail -n 15
sudo lsof +L1
journalctl --disk-usage`,
          notes: [
            { line: 1, text: 'Which filesystem is full?' },
            { line: 2, text: 'Out of inodes: millions of tiny files can fill a disk that still shows free space.' },
            { line: 3, text: 'The largest folders, staying on one filesystem (-x).' },
            { line: 4, text: 'Deleted files still held open keep their space until the process closes them or restarts.' },
            { line: 5, text: 'How much the system journal is using.' },
          ] },
        { t: 'quiz', q: 'A server reports no space left, yet df -h shows 40 percent free. What should you check next?', options: ['The DNS records', 'The TLS certificate', 'The number of CPU cores', 'Inode usage with df -i'], answer: 3, why: 'A filesystem can run out of inodes while it still has free bytes, usually because of huge numbers of small files.' },
        { t: 'h', text: 'Scenario 4: Terraform wants to destroy production' },
        { t: 'steps', items: [
          { title: 'Do not apply', text: 'Nothing is lost while you are only reading.' },
          { title: 'Check where you are', text: 'Right account, backend key, variables and branch?' },
          { title: 'Find the reason', text: 'The plan names the attribute that forces replacement. A renamed resource, a changed `count` index or a provider upgrade are common.' },
          { title: 'Fix in code', text: 'Use `moved` or `import`, revert the attribute or plan a migration with a backup.' },
          { title: 'Prevent', text: 'Add `prevent_destroy`, deletion protection and plan review in CI.' },
        ] },
        { t: 'h', text: 'Scenario 5: expired certificate at midnight' },
        { t: 'code', lang: 'bash', title: 'Confirm before you fix', code: `echo | openssl s_client -connect shop.example.com:443 -servername shop.example.com 2>/dev/null | openssl x509 -noout -subject -enddate
curl -sSIv https://shop.example.com 2>&1 | grep -iE "expire|issuer"
kubectl describe certificate shop-tls -n edge`,
          notes: [
            { line: 1, text: 'Prints which certificate the server really presents and when it ends. The servername option matters when one address hosts many sites.' },
            { line: 3, text: 'If cert-manager issues it, the events explain why renewal failed, often a DNS or permission change.' },
          ] },
        { t: 'hand', text: 'Then add an alert for certificates expiring within a couple of weeks. The best answer to a scenario always ends with how it will not happen again.' },
        { t: 'diagram', kind: 'tree', title: 'Which direction to look', root: { label: 'site is failing', children: [
          { label: 'everyone, all pages', sub: 'DNS, certificate, load balancer, whole app' },
          { label: 'one page or action', sub: 'one service or one dependency' },
          { label: 'one zone or node', sub: 'infrastructure: drain and investigate' },
          { label: 'started with a release', sub: 'roll back first' },
        ] } },
        { t: 'table', title: 'Short scenario answers', head: ['Scenario', 'First command or look', 'Likely causes'], rows: [
          ['Node `NotReady`', '`kubectl describe node`', 'kubelet stopped, disk or memory pressure, network'],
          ['Pipeline from 6 to 25 minutes', 'Compare step timings with an old run', 'Cache misses, new tests, slow runner'],
          ['Memory grows until killed', 'Memory graph per pod over a day', 'A leak or an unbounded cache'],
          ['Cluster costs too much', 'Requests compared with real usage', 'Oversized requests, idle nodes, forgotten environments'],
        ] },
        { t: 'h', text: 'A design question you should rehearse' },
        { t: 'p', text: '"Take a repository to production." Walk through it in order and name your trade-offs.' },
        { t: 'diagram', kind: 'layers', title: 'A complete answer, layer by layer', layers: [
          { label: 'Code and CI', sub: 'review, tests, scans, one signed image', tone: 'violet' },
          { label: 'Infrastructure', sub: 'Terraform: network, cluster, database, remote state', tone: 'amber' },
          { label: 'Delivery', sub: 'GitOps, staging then production, canary or rolling', tone: 'cyan' },
          { label: 'Runtime', sub: 'probes, requests, autoscaling, zones, disruption budget', tone: 'green' },
          { label: 'Operations', sub: 'SLOs, dashboards, alerts, runbooks, backups', tone: 'pink' },
        ] },
        { t: 'compare', left: { title: 'Weak answer', tone: 'bad', items: ['Lists tools', 'Adds a service mesh and several clusters on day one', 'Never mentions failure, cost or rollback'] }, right: { title: 'Strong answer', tone: 'good', items: ['Asks about traffic, team size and risk', 'Starts simple and says when to add more', 'Explains rollback, secrets, backups and signals'] } },
        { t: 'quiz', q: 'Only the pods on one particular node are returning slow responses. What is the sensible first move?', options: ['Cordon that node, move its pods elsewhere and investigate the node', 'Redeploy the whole application with more replicas', 'Delete the cluster', 'Increase the SLO window'], answer: 0, why: 'The pattern points at the node. Cordoning stops new pods landing there and moving work restores users while you investigate.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Pick one scenario above and answer it aloud in two minutes while recording yourself. A good recording starts with scope and "what changed", names a specific command and what you expect to see, offers a safe mitigation, and ends with prevention. If you listed three fixes before looking at anything, record it again.' },
        { t: 'qa', title: 'Scenario questions', items: [
          { q: 'A node shows NotReady. What do you check?', a: 'Node conditions and events, whether the machine is up and reachable, kubelet and container runtime status and logs, disk, memory or process pressure, network to the API server and certificate expiry. Meanwhile confirm workloads rescheduled elsewhere.' },
          { q: 'The pipeline suddenly takes 25 minutes instead of 6. How do you approach it?', a: 'Compare step timings with a good run, check cache hits, new dependencies or tests, runner queue time and external registries. Fix the biggest step: cache, parallelise or split.' },
          { q: 'Memory grows steadily until pods are killed every few hours.', a: 'That pattern suggests a leak. Graph memory per pod against releases, capture a heap profile, roll back if a release introduced it, and treat raising the limit only as a temporary measure.' },
          { q: 'Tell me about an incident you handled.', a: 'Use a short structure: situation and impact, what you checked and why, the mitigation, the root cause, and the change you made afterwards. A lab or personal project counts if you describe it honestly.' },
          { q: 'How would you cut cloud cost for a cluster?', a: 'Measure usage against requests, right-size, autoscale pods and nodes, remove idle environments, use spot capacity for tolerant work, review storage and data transfer, and watch that reliability targets still hold.' },
        ] },
        { t: 'h', text: 'How to practise' },
        { t: 'list', ordered: true, items: [
          'Run a local cluster with kind and break it on purpose: wrong image tag, tiny memory limit, wrong selector.',
          'Write Terraform for a small system, change something by hand and watch the plan report drift.',
          'Add one metric, one dashboard and one burn rate alert to your own project.',
          'Write a one page review for every problem you solve. Those become your interview stories.',
        ] },
        { t: 'hand', text: 'It is fine to say "I have not used that, here is how I would find out". Interviewers trust that far more than a confident invention.' },
        { t: 'keypoints', items: [
          'Scope, ask what changed, mitigate, then split the path.',
          'Say your reasoning aloud and test one idea at a time.',
          'Know the evidence for 502, 503, Pending, OOMKilled and full disks.',
          'End every scenario with prevention.',
          'Practise by breaking your own systems.',
        ] },
      ],
    },
  ],
};
