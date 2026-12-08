export default {
  id: 'cloud-aws', title: 'Cloud & AWS', icon: 'cloud', color: '#d97706', desc: 'Servers, storage, networks, databases and security in the cloud.', level: 'Intermediate',
  lectures: [
    // ───────────────────────────────────────── 1
    {
      id: 'what-is-cloud', title: 'What the cloud is, and where it lives', minutes: 19, part: 'Part 1 · Start safely',
      summary: 'Renting computers by the second, and the map of regions and zones that every later decision depends on.',
      blocks: [
        { t: 'h', text: 'Someone else\'s computers, on demand' },
        { t: 'p', text: 'A **server** is a computer that stays on and answers requests from other computers. Servers live in **data centres**, large buildings with power, cooling and fast network links. A company once had to buy servers, wait weeks for delivery and guess how many it would need.' },
        { t: 'p', text: '**Cloud computing** means renting those resources over the internet, in minutes, and paying for what you use. **AWS** (Amazon Web Services) is one of the large providers, along with Microsoft Azure and Google Cloud. What AWS rents out is organised into **services**, each doing one kind of job.' },
        { t: 'analogy', title: 'In real life', text: 'Electricity. You do not build a power station to run a fan. You plug in, use what you need and pay the meter. The catch is the same too: leave everything switched on and the bill keeps growing.' },
        { t: 'table', title: 'Owning compared with renting', head: ['Question', 'Your own servers', 'Cloud'], rows: [
          ['Time to get a new machine', 'Days or weeks', 'Minutes'],
          ['Cost shape', 'Large payment up front', 'Ongoing bill for usage'],
          ['Traffic doubles', 'Buy more and wait', 'Add capacity, remove it later'],
          ['Who replaces a failed disk?', 'You', 'The provider'],
          ['Main risk', 'Buying too much or too little', 'Forgetting something is running'],
        ] },
        { t: 'hand', text: 'The cloud is not automatically cheaper. It is faster and more flexible. Cheap comes from switching off what you do not use.' },
        { t: 'h', text: 'How much do you manage?' },
        { t: 'p', text: 'A **virtual machine** is a computer made of software. One physical server is divided into several of them, each behaving like a separate computer. That trick is what lets a provider rent you a slice. Services differ in how much of the work they leave to you.' },
        { t: 'diagram', kind: 'layers', title: 'Three levels of service', layers: [
          { label: 'SaaS: software as a service', sub: 'you just use it, such as web email', tone: 'green' },
          { label: 'PaaS: platform as a service', sub: 'you bring code and data; the platform runs it', tone: 'amber' },
          { label: 'IaaS: infrastructure as a service', sub: 'you get a virtual machine and run everything on it', tone: 'amber' },
          { label: 'Your own hardware', sub: 'you handle everything, including the building', tone: 'gray' },
        ] },
        { t: 'p', text: 'You will also hear **managed service**: AWS runs the software for you, including patching and often backups. A database you install yourself on a virtual machine is not managed. One that AWS operates is.' },
        { t: 'h3', text: 'What happens when you ask for a server' },
        { t: 'p', text: 'You never talk to a machine directly at first. You send a request to a service **API** (the list of requests it accepts), and AWS does the rest in its data centre.' },
        { t: 'diagram', kind: 'seq', title: 'From a click to a running machine', caption: 'The last arrow is the part beginners forget: the meter runs until you remove it.', actors: ['you', 'AWS API', 'physical host', 'your new server'], messages: [
          { from: 0, to: 1, text: 'start one small Linux machine in Mumbai' },
          { from: 1, to: 1, text: 'check who you are and what you may do' },
          { from: 1, to: 2, text: 'pick a host with spare room' },
          { from: 2, to: 3, text: 'create a virtual machine, attach a disk' },
          { from: 1, to: 0, text: 'here is its ID', dashed: true },
          { from: 3, to: 0, text: 'ready to use, billing has started', dashed: true },
        ] },
        { t: 'table', title: 'The service names you meet first', head: ['You need', 'AWS service', 'Plain meaning'], rows: [
          ['A server to control', 'EC2', 'Virtual machines'],
          ['Somewhere to keep files', 'S3', 'Object storage'],
          ['A database run for you', 'RDS', 'Managed relational database'],
          ['Code that runs only when called', 'Lambda', 'Serverless functions'],
          ['A private network', 'VPC', 'Your fenced-off part of AWS'],
          ['Who may do what', 'IAM', 'Identities and permissions'],
          ['Logs and alarms', 'CloudWatch', 'Monitoring'],
          ['A name for your site', 'Route 53', 'DNS'],
        ] },
        { t: 'h', text: 'The shared responsibility model' },
        { t: 'p', text: 'AWS secures the cloud: buildings, hardware and the underlying network. You secure what you put **in** the cloud: who can sign in, what is exposed to the internet, your data and your software. Most cloud leaks come from the customer half.' },
        { t: 'compare', left: { title: 'AWS looks after', tone: 'neutral', items: ['Physical security of data centres', 'Hardware repair and replacement', 'The software that creates virtual machines', 'The software inside managed services'] }, right: { title: 'You look after', tone: 'neutral', items: ['Accounts, passwords and permissions', 'What the internet is allowed to reach', 'Your data and whether it is backed up', 'Updates inside your own virtual machines'] } },
        { t: 'quiz', q: 'A storage folder in your AWS account was made readable by the whole internet and data leaked. Under the shared responsibility model, whose job was it to prevent this?', options: ['AWS, because it owns the disks', 'The internet provider', 'The customer, who controls access settings', 'Nobody, public access is unavoidable'], answer: 2, why: 'Access configuration is the customer\'s responsibility. AWS secures the infrastructure underneath.' },
        { t: 'h', text: 'Regions and Availability Zones' },
        { t: 'p', text: 'A **Region** is a geographic area, such as Mumbai (`ap-south-1`) or North Virginia (`us-east-1`). Each Region has several **Availability Zones** (AZs). An AZ is one or more data centres with its own power and networking, physically separate from the others but joined by very fast links.' },
        { t: 'diagram', kind: 'tree', title: 'One Region from the top', root: { label: 'Region ap-south-1', sub: 'Mumbai', tone: 'amber', children: [
          { label: 'AZ ap-south-1a', sub: 'data centres, own power', tone: 'green' },
          { label: 'AZ ap-south-1b', sub: 'separate site', tone: 'green' },
          { label: 'AZ ap-south-1c', sub: 'separate site', tone: 'green' },
        ] } },
        { t: 'p', text: 'There are also **edge locations**, many small sites close to users. A content delivery network (CDN), which AWS calls **CloudFront**, keeps copies of your files there so a visitor far away gets them quickly.' },
        { t: 'table', title: 'Choosing a Region', head: ['Ask', 'Why it matters'], rows: [
          ['Where are the users?', 'Distance adds delay, called **latency**'],
          ['Are there laws about the data?', 'Some data must stay in a particular country'],
          ['Is the service offered there?', 'New services reach some Regions later'],
          ['What does it cost there?', 'Prices differ between Regions. Check the pricing page'],
        ] },
        { t: 'hand', text: 'Lost a server you made yesterday? Check the Region menu at the top right of the console. Nine times in ten you are looking at the wrong one.' },
        { t: 'h3', text: 'Walkthrough: place a small shop on the map' },
        { t: 'p', text: 'Your shoppers are in India, the data must stay there, and the shop must survive a data centre problem. Decide in this order.' },
        { t: 'steps', items: [
          { title: 'Region', text: '`ap-south-1` (Mumbai): close to users, and the data stays in the country. India also has `ap-south-2` (Hyderabad).' },
          { title: 'Zones', text: 'Run one copy of the app in `ap-south-1a` and another in `ap-south-1b`.' },
          { title: 'Data', text: 'A database with a standby in a second zone.' },
          { title: 'Edge', text: 'CloudFront serves images from sites near each visitor.' },
          { title: 'Check', text: 'If zone `a` loses power, what is left? An app copy and the standby database in other zones. The shop keeps selling.' },
        ] },
        { t: 'diagram', kind: 'graph', title: 'Two zones and an edge', nodes: [
          { id: 'u', label: 'shopper', x: 6, y: 50, tone: 'violet' },
          { id: 'e', label: 'edge location', x: 30, y: 50, tone: 'cyan' },
          { id: 'a', label: 'app in zone a', x: 66, y: 20, tone: 'amber' },
          { id: 'b', label: 'app in zone b', x: 66, y: 80, tone: 'green' },
          { id: 'd', label: 'database + standby', x: 92, y: 50, tone: 'pink' },
        ], edges: [
          { from: 'u', to: 'e', directed: true },
          { from: 'e', to: 'a', directed: true },
          { from: 'e', to: 'b', directed: true },
          { from: 'a', to: 'd', directed: true },
          { from: 'b', to: 'd', directed: true },
        ] },
        { t: 'h', text: 'Three ways to drive AWS' },
        { t: 'p', text: 'The **console** is the website with buttons. The **CLI** (command line interface) is a program called `aws` that you type into a terminal, a window for typed commands. **SDKs** are libraries your code calls. All three talk to the same **API** (application programming interface), the set of requests a service accepts. The commands below work once you sign in, which the next lecture sets up safely.' },
        { t: 'code', lang: 'bash', title: 'Explore the map (read-only)', code: `aws --version
aws ec2 describe-regions --query "Regions[].RegionName" --output table
aws ec2 describe-availability-zones --region ap-south-1 \\
  --query "AvailabilityZones[].ZoneName" --output text`,
          notes: [
            { line: 1, text: 'Check the tool is installed.' },
            { line: 2, text: 'The shape is aws, service, action. ec2 is the virtual machine service. --query trims the answer.' },
            { line: 3, text: 'A backslash at the end of a line continues the command on the next.' },
            { line: 4, text: 'List the zones of one Region.' },
          ],
          output: `ap-south-1a	ap-south-1b	ap-south-1c` },
        { t: 'callout', kind: 'warn', title: 'Before you create anything', text: 'Do the next lecture first. It sets a spending alert and locks down your account. Learners who skip it are the ones who write "I got a surprise bill" posts.' },
        { t: 'quiz', q: 'Why would you run copies of an app in two Availability Zones?', options: ['So it stays up if one data centre site fails', 'To halve the bill', 'Because one zone can only hold one server', 'To make the code run twice as fast'], answer: 0, why: 'Zones fail independently, so a copy in another zone keeps serving.' },
        { t: 'table', title: 'Beginner confusions: symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['The server you created has vanished', 'The console shows another Region', 'Switch Region, or add `--region` to the command'],
          ['`Unable to locate credentials`', 'The CLI is not signed in', 'Sign in as shown in the next lecture'],
          ['`You must specify a region`', 'No default set', '`aws configure set region ap-south-1`'],
          [
            'A bill after "deleting everything"',
            'Resources left in another Region, or disks and addresses left behind',
            'Check Cost Explorer grouped by Region and service',
          ],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Without creating anything, open the AWS pricing page for EC2 and compare the hourly price of one small instance type in `us-east-1` and `ap-south-1`. Then multiply by 730 (roughly the hours in a month). A correct answer is two monthly figures and one sentence on which Region you would pick for users in India, and why price alone does not decide it.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What is the difference between a Region and an Availability Zone?', a: 'A Region is a separate geographic area. It contains several Availability Zones, each one or more data centres with independent power and networking. You use multiple zones for high availability and multiple Regions for disaster recovery or to be near distant users.' },
          { q: 'Explain IaaS, PaaS and SaaS with examples.', a: 'IaaS gives raw building blocks such as virtual machines (EC2). PaaS runs your code on a platform you do not administer (AWS Elastic Beanstalk is an example). SaaS is finished software you simply use, such as hosted email.' },
          { q: 'What is the shared responsibility model?', a: 'AWS is responsible for security of the cloud (facilities, hardware, core software); the customer is responsible for security in the cloud (identities, access, network exposure, data, and guest operating systems). The line moves: with managed services AWS takes on more.' },
        ] },
        { t: 'keypoints', items: [
          'Cloud means renting resources on demand and paying for use.',
          'The more managed the service, the less you operate yourself.',
          'AWS secures the infrastructure; you secure your setup and data.',
          'A Region holds several independent Availability Zones.',
          'Set cost alerts and secure the account before building.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 2
    {
      id: 'account-safety-iam', title: 'Cost alarms, account safety and IAM', minutes: 22, part: 'Part 1 · Start safely',
      summary: 'Set a spending alert first, lock the root user away, then learn how AWS decides who may do what.',
      blocks: [
        { t: 'h', text: 'Step zero: an alert on spending' },
        { t: 'p', text: 'An **AWS account** is the container for everything you create and the thing that gets billed. Newer accounts choose a **free plan** or a **paid plan** at sign-up. The free plan cannot charge you, but it ends after a limited time or when its credits run out, and then the account closes. A paid plan charges whatever exceeds your credits. Terms change, so read the current Free Tier page yourself.' },
        { t: 'p', text: 'Either way, create a **budget** before your first resource. A **resource** is any thing you create, such as a server or a database. AWS Budgets watches your spending and emails you when it passes a line you choose. In the console: Billing and Cost Management, then Budgets, then Create budget.' },
        { t: 'steps', items: [
          { title: 'Create a monthly cost budget', text: 'Pick a small amount you would be annoyed, but not hurt, to pay.' },
          { title: 'Add alerts', text: 'One when **actual** spend passes a percentage, and one when the **forecast** for the month passes 100 percent.' },
          { title: 'Count spending before credits', text: 'In the advanced options, leave credits out of the calculation. Otherwise free credits can hide real usage and the alert stays quiet while they drain.' },
          { title: 'Check your email', text: 'Make sure the address is one you read daily.' },
        ] },
        { t: 'callout', kind: 'warn', title: 'An alert is not a brake', text: 'Budget data is refreshed only a few times a day, and a budget does not stop resources by itself. Treat the email as a smoke alarm: it tells you to go and look.' },
        { t: 'hand', text: 'I set the budget before I even look at the services menu. Two minutes now beats a long, polite email to support later.' },
        { t: 'h', text: 'Protect the root user' },
        { t: 'p', text: 'The email and password you signed up with is the **root user**. It can do everything, including closing the account. Give it a long unique password and **MFA** (multi-factor authentication): a second proof such as a code from an app or a security key. Never create access keys for root, and stop using it for daily work.' },
        { t: 'analogy', title: 'An office building with a reception desk', text: 'IAM is the desk that every visitor passes. A user is a staff member with a permanent badge. A group is a department. A role is a visitor badge you collect for the day and hand back. A policy is the list of doors a badge opens. A locked door is the normal state.' },
        { t: 'h', text: 'IAM: who may do what' },
        { t: 'p', text: '**IAM** (Identity and Access Management) controls every request to AWS. Learn its four words and most error messages start to make sense.' },
        { t: 'table', title: 'The building blocks', head: ['Thing', 'What it is', 'Credentials'], rows: [
          ['**User**', 'An identity for one person or program', 'Long-lasting password or keys'],
          ['**Group**', 'A set of users that share permissions', 'None of its own'],
          ['**Role**', 'An identity that is borrowed for a while', 'Temporary, issued on request'],
          ['**Policy**', 'A document listing what is allowed or denied', 'Not an identity'],
        ] },
        { t: 'p', text: 'A policy is written in **JSON**, a simple text format of names and values. Each AWS resource has a unique address called an **ARN** (Amazon Resource Name), which policies use to say exactly what they cover. Object storage in AWS is called **S3** and its top-level containers are **buckets**. This policy lets someone read one bucket and nothing else.' },
        { t: 'code', lang: 'json', title: 'read-uploads.json', code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "s3:ListBucket",
      "Resource": "arn:aws:s3:::shop-uploads-demo"
    },
    {
      "Effect": "Allow",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::shop-uploads-demo/*"
    }
  ]
}`,
          notes: [
            { line: 2, text: 'The version of the policy language, not today\'s date. Keep it as is.' },
            { line: 5, text: 'Allow or Deny.' },
            { line: 6, text: 'Service, colon, operation. Listing the names is a permission on the bucket itself.' },
            { line: 12, text: 'The /* means the files inside the bucket. Mixing up these two ARNs is a classic mistake.' },
          ] },
        { t: 'diagram', kind: 'flow', title: 'How a request is judged', direction: 'col', caption: 'Simplified: organisation-wide limits can narrow this further.', steps: [
          { label: 'Start', sub: 'everything is denied by default', tone: 'gray' },
          { label: 'Any explicit Deny?', sub: 'if yes, stop: denied', tone: 'red' },
          { label: 'Any matching Allow?', sub: 'if no, denied', tone: 'amber' },
          { label: 'Request allowed', tone: 'green' },
        ] },
        { t: 'quiz', q: 'One policy attached to a user allows deleting a file and another attached to the same user explicitly denies it. What happens?', options: ['Allowed, because Allow was granted', 'The newest policy wins', 'AWS asks the root user', 'Denied, because an explicit Deny always wins'], answer: 3, why: 'An explicit Deny overrides any number of Allows.' },
        { t: 'h3', text: 'Walkthrough: judge three requests' },
        { t: 'p', text: 'A user has only the `read-uploads.json` policy above. Take each request and look for a matching Allow.' },
        { t: 'table', title: 'Request by request', head: ['Request', 'Action and resource', 'Match?', 'Result'], rows: [
          ['Read `a.pdf`', '`s3:GetObject` on `.../shop-uploads-demo/a.pdf`', 'The `/*` statement', 'Allowed'],
          ['List the bucket', '`s3:ListBucket` on the bucket ARN', 'The first statement', 'Allowed'],
          ['Delete `a.pdf`', '`s3:DeleteObject`', 'None', 'Denied by default'],
        ] },
        { t: 'code', lang: 'text', title: 'What a refusal looks like', code: `An error occurred (AccessDenied) when calling the DeleteObject operation:
User: arn:aws:iam::123456789012:user/asha is not authorized to perform:
s3:DeleteObject on resource: "arn:aws:s3:::shop-uploads-demo/a.pdf"
because no identity-based policy allows the s3:DeleteObject action`, notes: [
          { line: 2, text: 'WHO asked.' },
          { line: 3, text: 'WHAT action, on WHICH resource.' },
          { line: 4, text: 'WHY. Read this part: it tells you which kind of policy to look at.' },
        ] },
        { t: 'p', text: 'The exact wording varies between services, but who, what and which resource are the three things to find.' },
        { t: 'h', text: 'Roles: no keys to leak' },
        { t: 'p', text: 'A program running on AWS should never have a password stored in its files. Instead you give the machine a **role**. The service behind this, **STS** (Security Token Service), hands out credentials that expire. A role has two parts: a **trust policy** saying who may borrow it, and permission policies saying what it can then do.' },
        { t: 'code', lang: 'json', title: 'trust-ec2.json', code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": { "Service": "ec2.amazonaws.com" },
      "Action": "sts:AssumeRole"
    }
  ]
}`,
          notes: [
            { line: 6, text: 'The principal is who is trusted: here, the virtual machine service EC2.' },
            { line: 7, text: 'Assuming a role means borrowing it and receiving temporary credentials.' },
          ] },
        { t: 'h3', text: 'How a role hands out credentials' },
        { t: 'diagram', kind: 'seq', title: 'An app on EC2 reads a file', caption: 'The AWS SDK does the first four steps for you and fetches fresh ones before they expire.', actors: ['app', 'instance metadata', 'STS', 'S3'], messages: [
          { from: 0, to: 1, text: 'any credentials for me?' },
          { from: 1, to: 2, text: 'this instance has role shop-web' },
          { from: 2, to: 1, text: 'temporary key, secret, token and expiry', dashed: true },
          { from: 1, to: 0, text: 'here they are', dashed: true },
          { from: 0, to: 3, text: 'GetObject, signed with them' },
          { from: 3, to: 0, text: 'the file', dashed: true },
        ] },
        { t: 'code', lang: 'python', title: 'No keys anywhere in the code', code: `import boto3

s3 = boto3.client("s3")
s3.download_file("shop-uploads-demo", "invoices/invoice.pdf", "invoice.pdf")`, notes: [
          { line: 1, text: 'boto3 is the AWS SDK for Python.' },
          { line: 3, text: 'No password given. The SDK looks for credentials by itself: environment, your signed-in profile, then the role of the machine.' },
        ] },
        { t: 'p', text: 'The same two lines work on your laptop with your own sign-in and on a server with its role. That is the reason never to type a key into code.' },
        { t: 'h', text: 'Signing in as a person' },
        { t: 'p', text: 'For your own daily use, AWS recommends **IAM Identity Center**, which gives people temporary credentials through one sign-in page. Companies use it across many accounts. Note that its organisation-wide setup uses a feature called AWS Organizations, and joining that upgrades a free plan account to paid. A solo learner on the free plan can instead create one IAM user with MFA.' },
        { t: 'code', lang: 'bash', title: 'Sign in from the terminal', code: `aws login
aws sts get-caller-identity
aws configure set region ap-south-1
aws logout`,
          notes: [
            { line: 1, text: 'Opens your browser and issues temporary credentials from your console sign-in. Needs a recent CLI version 2. An IAM user also needs the SignInLocalDevelopmentAccess policy.' },
            { line: 2, text: 'Who does AWS think I am? Run this whenever you get an access error.' },
            { line: 3, text: 'Set the default Region.' },
            { line: 4, text: 'End the session when you are done. With Identity Center you use aws configure sso and aws sso login instead.' },
          ] },
        { t: 'hand', text: 'Grant the least access that gets the job done, then widen when something is refused. Starting with full admin and promising to tighten later never happens.' },
        { t: 'callout', kind: 'mistake', title: 'Access keys in code', text: 'An **access key** is a long-lasting ID and secret for programs. Committed to a public code repository, it can be found by automated scanners within minutes and used to start expensive machines. Prefer roles and temporary sign-ins.' },
        { t: 'quiz', q: 'An app on a virtual machine needs to read files from S3. What is the recommended way to give it access?', options: ['Put the root user password in a settings file', 'Attach an IAM role to the machine', 'Make the bucket public', 'Store an administrator access key in the code'], answer: 1, why: 'A role gives temporary, automatically renewed credentials limited to what the policy allows.' },
        { t: 'table', title: 'Access problems: symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          [
            '`AccessDenied` although a policy allows it',
            'An explicit Deny, a permissions boundary or an organisation rule also applies',
            'Read the message and every attached policy',
          ],
          ['Listing works, download fails', 'Only the bucket ARN is allowed', 'Add the `/*` object ARN'],
          ['`ExpiredToken`', 'The temporary session ended', 'Sign in again'],
          ['The wrong account gets the resource', 'Another profile is active', '`aws sts get-caller-identity`, then use `--profile`'],
          ['`not authorized to perform: iam:PassRole`', 'Handing a role to a service needs its own permission', 'Allow `iam:PassRole` on that one role'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write a policy that lets someone upload to `shop-uploads-demo/invoices/` and do nothing else. A correct answer has one statement: `Effect` Allow, `Action` `s3:PutObject`, `Resource` `arn:aws:s3:::shop-uploads-demo/invoices/*`. There is no list or read permission, and the object ARN ends in `/*`.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What is the difference between an IAM user and a role?', a: 'A user is a lasting identity with its own long-term credentials. A role has none; a trusted person or service assumes it and receives temporary credentials. Roles are preferred for services and for people signing in through a company directory.' },
          { q: 'What does least privilege mean?', a: 'Each identity gets only the actions on only the resources it needs. It limits the damage from a bug or a stolen credential.' },
          { q: 'How would you secure a brand new AWS account?', a: 'Set a budget with alerts, turn on MFA for root and keep no root access keys, create named sign-ins with temporary credentials, apply least privilege, and keep activity logging on.' },
        ] },
        { t: 'keypoints', items: [
          'Create a budget alert before creating resources.',
          'Root gets MFA and is not used daily.',
          'Everything is denied unless allowed; explicit Deny wins.',
          'Give programs roles, not access keys.',
          '`aws sts get-caller-identity` tells you who you are.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 3
    {
      id: 'ec2', title: 'EC2: your virtual servers', minutes: 21, part: 'Part 2 · Compute, storage, network',
      summary: 'Launch a Linux machine, choose its size, let it in safely, and understand what keeps costing money.',
      blocks: [
        { t: 'h', text: 'A computer you can create and destroy' },
        { t: 'p', text: '**EC2** (Elastic Compute Cloud) rents virtual machines, each called an **instance**. You choose what is on its disk, how big it is and who can reach it. Minutes later you have a Linux server, and you can delete it just as fast.' },
        { t: 'table', title: 'What you choose at launch', head: ['Choice', 'Meaning'], rows: [
          ['**AMI** (Amazon Machine Image)', 'The disk template: operating system plus anything preinstalled'],
          ['**Instance type**', 'How much processor and memory'],
          ['**EBS volume**', 'The network-attached disk the machine boots from'],
          ['**Subnet**', 'Which slice of your private network, and so which zone'],
          ['**Security group**', 'A firewall: rules saying which connections are allowed'],
          ['**IAM role**', 'What the software on it may do in AWS'],
        ] },
        { t: 'h3', text: 'Reading an instance type' },
        { t: 'diagram', kind: 'cells', title: 'Taking m7g.large apart', rows: [
          { label: 'Part', cells: ['m', '7', 'g', 'large'] },
          { label: 'Means', cells: ['family', 'generation', 'extra trait', 'size'], highlight: [0, 3] },
          { label: 'Here', cells: ['general purpose', '7th', 'Graviton (ARM) processor', '2 virtual CPUs'] },
        ] },
        { t: 'p', text: 'Common families: `t` for small, bursty workloads, `m` for a balance, `c` for heavy computing, `r` for lots of memory. **ARM** is a different processor design from the common x86. It often gives good value, but your software must be built for it.' },
        { t: 'hand', text: 'The t family earns credits while idle and spends them when busy. A server that is fast in the morning and crawls by noon may simply have run out.' },
        { t: 'analogy', title: 'Hiring a furnished room', text: 'The AMI is how the room is furnished when you walk in. The instance type is the size of the room. The disk is the cupboard, the security group is the lock on the door, and the role is the pass that lets you use shared facilities. Stopping is going on holiday while still paying for the cupboard. Terminating is handing back the keys and clearing the room.' },
        { t: 'h3', text: 'What happens at launch' },
        { t: 'diagram', kind: 'flow', title: 'From run-instances to a web page', steps: [
          { label: 'pending', sub: 'host chosen, disk made from the AMI', tone: 'violet' },
          { label: 'boot', sub: 'the operating system starts', tone: 'cyan' },
          { label: 'cloud-init', sub: 'runs your user data once', tone: 'amber' },
          { label: 'running and checked', sub: 'status checks pass', tone: 'green' },
          { label: 'serving', sub: 'security group lets visitors in', tone: 'pink' },
        ] },
        { t: 'p', text: '"Running" only means the machine is on. Your user data may still be installing software for a minute or two after that.' },
        { t: 'h', text: 'Launching from the command line' },
        { t: 'p', text: '**User data** is a script that runs once, as the administrator, the first time the instance boots. It is how a new machine sets itself up with no human logging in.' },
        { t: 'code', lang: 'bash', title: 'setup.sh (the user data)', code: `#!/bin/bash
dnf install -y nginx
echo "Hello from $(hostname)" > /usr/share/nginx/html/index.html
systemctl enable --now nginx`,
          notes: [
            { line: 2, text: 'dnf installs software on Amazon Linux. nginx is a web server program.' },
            { line: 3, text: 'Write a tiny page showing the machine name.' },
            { line: 4, text: 'Start it now and after every reboot.' },
          ] },
        { t: 'code', lang: 'bash', title: 'Launch one instance', code: `aws ec2 run-instances \\
  --image-id resolve:ssm:/aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64 \\
  --instance-type t3.micro \\
  --iam-instance-profile Name=shop-web \\
  --security-group-ids sg-0123456789abcdef0 \\
  --subnet-id subnet-0123456789abcdef0 \\
  --metadata-options HttpTokens=required \\
  --user-data file://setup.sh \\
  --tag-specifications 'ResourceType=instance,Tags=[{Key=project,Value=shop}]'`,
          notes: [
            { line: 2, text: 'Look up the newest Amazon Linux 2023 image instead of hard-coding an ID that differs per Region.' },
            { line: 4, text: 'An instance profile is the wrapper that attaches an IAM role to a machine. Create the role first.' },
            { line: 5, text: 'Use your own IDs for the security group and subnet.' },
            { line: 7, text: 'Require the safer version (IMDSv2) of the service through which the machine reads its own details and role credentials.' },
            { line: 9, text: 'A tag is a name and value label. You will use it to find and cost things later.' },
          ] },
        { t: 'h', text: 'Getting in' },
        { t: 'p', text: 'The traditional way is **SSH**, an encrypted remote terminal, using a **key pair**: you keep the private half and AWS puts the public half on the machine. It needs port 22 (the numbered door SSH uses) to be open. **Session Manager**, part of a service called Systems Manager, gives you a terminal with no open port at all. The instance needs a role containing the policy `AmazonSSMManagedInstanceCore` and a network route to the service.' },
        { t: 'code', lang: 'bash', title: 'Connect and check', code: `aws ssm start-session --target i-0123456789abcdef0

ssh -i ~/.ssh/shop.pem ec2-user@203.0.113.25
sudo tail -n 40 /var/log/cloud-init-output.log`,
          notes: [
            { line: 1, text: 'Needs the Session Manager plugin installed next to the CLI. The console offers the same under Connect.' },
            { line: 3, text: 'The SSH alternative. The default user on Amazon Linux is ec2-user; on Ubuntu images it is ubuntu.' },
            { line: 4, text: 'On the instance: the output of your user data script. Look here when setup did not happen.' },
          ] },
        { t: 'callout', kind: 'mistake', title: 'Port 22 open to the world', text: 'A rule allowing SSH from `0.0.0.0/0` (every address on the internet) is probed constantly. Use Session Manager, or allow only your own address.' },
        { t: 'quiz', q: 'Your user data script did not install the web server. Where do you look first?', options: ['The billing console', 'The AMI marketplace', 'The IAM password policy', 'The instance log /var/log/cloud-init-output.log'], answer: 3, why: 'That log captures everything the first-boot script printed, including errors.' },
        { t: 'h3', text: 'Walkthrough: find it, test it, remove it' },
        { t: 'code', lang: 'bash', title: 'The whole life of a practice instance', code: `ID=i-0123456789abcdef0
aws ec2 wait instance-status-ok --instance-ids "$ID"
IP=$(aws ec2 describe-instances --instance-ids "$ID" \\
  --query "Reservations[0].Instances[0].PublicIpAddress" --output text)
curl "http://$IP"
aws ec2 terminate-instances --instance-ids "$ID"`, output: 'Hello from ip-10-0-1-37.ap-south-1.compute.internal', notes: [
          { line: 1, text: 'Use the ID printed by run-instances.' },
          { line: 2, text: 'Block until the machine passes its health checks.' },
          { line: 3, text: 'Pull one value, the public address, out of the long reply.' },
          { line: 5, text: 'Works if the subnet is public, the machine has a public IP and port 80 is allowed.' },
          { line: 6, text: 'Clean up so the bill stops.' },
        ] },
        { t: 'h', text: 'Stop, start, terminate' },
        { t: 'diagram', kind: 'graph', title: 'The life of an instance', nodes: [
          { id: 'p', label: 'pending', x: 8, y: 40, tone: 'gray' },
          { id: 'r', label: 'running', x: 38, y: 40, tone: 'green' },
          { id: 's', label: 'stopped', x: 68, y: 10, tone: 'amber' },
          { id: 't', label: 'terminated', x: 90, y: 80, tone: 'red' },
        ], edges: [
          { from: 'p', to: 'r', directed: true },
          { from: 'r', to: 's', label: 'stop', directed: true },
          { from: 's', to: 'r', label: 'start', directed: true },
          { from: 'r', to: 't', label: 'terminate', directed: true },
        ] },
        { t: 'p', text: 'A **stopped** instance has no compute charge, but its disks are still billed, and so is any fixed public address you reserved (an **Elastic IP**). **Terminate** deletes it for good. The automatic public address changes after a stop and start. AWS charges for public IPv4 addresses (the familiar four-number kind), so give one only to machines that need it.' },
        { t: 'table', title: 'Ways to pay', head: ['Option', 'Idea', 'Good for'], rows: [
          ['On-Demand', 'Pay as you go, no promise', 'Learning, unpredictable work'],
          ['Savings Plans or Reserved Instances', 'Commit to one or three years for a lower rate', 'Steady, always-on load'],
          ['Spot', 'Spare capacity at a discount; AWS can reclaim it with about two minutes of warning', 'Work that can be interrupted and retried'],
        ] },
        { t: 'hand', text: 'Treat servers as replaceable. If rebuilding one means remembering what you typed last spring, the recipe belongs in user data or an image.' },
        { t: 'quiz', q: 'You stop an EC2 instance for a month. Which of these can still cost money?', options: ['Its processor time', 'Its memory', 'Its EBS disk', 'Nothing at all'], answer: 2, why: 'Stopped instances have no compute charge, but the storage still exists and is billed.' },
        { t: 'table', title: 'What is billed in each state', head: ['State', 'Compute', 'EBS disk', 'Data kept?'], rows: [
          ['Running', 'Yes', 'Yes', 'Yes'],
          ['Stopped', 'No', 'Yes', 'Yes, on the EBS disk'],
          ['Terminated', 'No', 'No, if the volume is set to delete with it', 'Root volume gone by default'],
        ] },
        { t: 'diagram', kind: 'tree', title: 'What one instance is made of', root: { label: 'instance', children: [
          { label: 'AMI', sub: 'operating system template' },
          { label: 'EBS root volume', sub: 'survives a stop' },
          { label: 'network interface', sub: 'private IP, optional public IP', children: [{ label: 'security group', sub: 'what may connect' }] },
          { label: 'instance profile', sub: 'carries the IAM role' },
        ] } },
        { t: 'h', text: 'Images: do not set up the same thing twice' },
        { t: 'p', text: 'User data is flexible, but installing everything at every boot is slow, and it fails if a download site is down. Once a machine is set up the way you like, you can save its disk as your own AMI and launch copies from it. Teams usually automate this: a pipeline (a chain of steps that runs on its own) builds a fresh image, tests it and publishes it. The usual split is to bake slow, stable things into the image and leave small per-environment settings to user data.' },
        { t: 'table', title: 'When an instance will not behave', head: ['Symptom', 'Look at'], rows: [
          ['Launch refused', 'The error text: often a quota (a limit on your account) or a missing permission'],
          ['Running, but the website does not load', 'Security group rule, public address, whether the web server started'],
          ['Failed status check', 'System check points to AWS hardware (stop and start moves it); instance check points to your operating system'],
          ['Session Manager shows nothing', 'Missing role, or no network route from the instance'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'On paper, choose for a small API that is idle most of the day with short bursts: the family, the payment option, and how you would log in. A strong answer is a `t` family instance, On-Demand while you learn, Session Manager with no port 22, a security group allowing only the web port, and a role instead of keys.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What is the difference between stopping and terminating an instance?', a: 'Stopping shuts it down but keeps its EBS volumes so it can start again, usually on different hardware. Terminating removes the instance, and by default its root volume is deleted.' },
          { q: 'When would you use Spot instances?', a: 'For fault-tolerant work such as batch processing, test pipelines or extra stateless web capacity, where losing a machine at short notice is acceptable. Not for a single database server.' },
          { q: 'How does an application on EC2 get AWS credentials?', a: 'From the IAM role attached through an instance profile. The SDK fetches temporary credentials from the instance metadata service and refreshes them automatically.' },
        ] },
        { t: 'keypoints', items: [
          'An instance is an AMI plus a type, disk, network, firewall and role.',
          'User data configures a machine on first boot.',
          'Prefer Session Manager to open SSH ports.',
          'Stopped is not free; terminated is gone.',
          'Match the payment option to how steady the work is.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 4
    {
      id: 'storage-s3-ebs', title: 'Storage: S3, EBS and EFS', minutes: 21, part: 'Part 2 · Compute, storage, network',
      summary: 'Files that live forever, disks that belong to servers, and how to keep both private and affordable.',
      blocks: [
        { t: 'h', text: 'Three shapes of storage' },
        { t: 'table', title: 'Pick by how the data is used', head: ['', 'S3 (object)', 'EBS (block)', 'EFS (file)'], rows: [
          ['Looks like', 'Files fetched over web requests', 'A raw disk', 'A shared network folder'],
          ['Used by', 'Anything with permission', 'Usually one instance', 'Many machines at once'],
          ['Where it lives', 'A Region, across several zones', 'One Availability Zone', 'A Region (standard setup)'],
          ['Typical use', 'Uploads, backups, websites, logs', 'Operating system, databases', 'Shared content between servers'],
        ] },
        { t: 'analogy', title: 'Warehouse, hard drive, shared cupboard', text: 'S3 is a huge warehouse: you hand over a labelled box and ask for it back by label. EBS is the hard drive screwed into your own computer. EFS is a cupboard in the corridor that several offices open at the same time.' },
        { t: 'h3', text: 'Why you cannot edit an S3 object in place' },
        { t: 'p', text: 'A block disk lets a program change a few bytes in the middle of a file, which databases need. S3 works with whole objects: you PUT a complete one and GET it back (or a range of its bytes). Changing one line means uploading the object again. That is why a database lives on EBS and a photo lives in S3.' },
        { t: 'diagram', kind: 'flow', title: 'One upload to S3', steps: [
          { label: 'PUT request', sub: 'bucket, key, bytes', tone: 'violet' },
          { label: 'permission check', sub: 'IAM and bucket policy', tone: 'cyan' },
          { label: 'encrypt', sub: 'on by default', tone: 'amber' },
          { label: 'copy across zones', sub: 'several facilities', tone: 'green' },
          { label: '200 OK', sub: 'only now is it stored', tone: 'pink' },
        ] },
        { t: 'h', text: 'S3: buckets, objects and keys' },
        { t: 'p', text: '**S3** (Simple Storage Service) stores **objects**: a file plus some information about it. Objects sit in a **bucket**, and each has a name called its **key**, such as `invoices/2026/12/a17.pdf`. The slashes look like folders but are only part of the name. By default, a bucket name must be unique across all AWS accounts.' },
        { t: 'p', text: 'S3 is designed for 99.999999999 percent **durability**, meaning the chance of losing an object is tiny. Durability is not the same as protection from you: delete a file and it is deleted, very reliably.' },
        { t: 'code', lang: 'bash', title: 'Everyday S3 commands', code: `aws s3 mb s3://shop-uploads-demo --region ap-south-1
aws s3 cp invoice.pdf s3://shop-uploads-demo/invoices/invoice.pdf
aws s3 ls s3://shop-uploads-demo/invoices/
aws s3 sync ./public s3://shop-uploads-demo/site --dryrun
aws s3 presign s3://shop-uploads-demo/invoices/invoice.pdf --expires-in 600`,
          notes: [
            { line: 1, text: 'mb is "make bucket". Choose your own unique name.' },
            { line: 2, text: 'Upload. Swap the two paths to download.' },
            { line: 4, text: 'Copy only what changed. --dryrun shows the plan first.' },
            { line: 5, text: 'A presigned URL is a temporary web link to one private object, here valid for 600 seconds.' },
          ] },
        { t: 'diagram', kind: 'seq', title: 'Private files without a public bucket', actors: ['Browser', 'Your app', 'S3'], messages: [
          { from: 0, to: 1, text: 'I want my invoice' },
          { from: 1, to: 1, text: 'check this user owns it' },
          { from: 1, to: 0, text: 'presigned URL, short expiry', dashed: true },
          { from: 0, to: 2, text: 'GET using that URL' },
          { from: 2, to: 0, text: 'the file', dashed: true },
        ] },
        { t: 'h', text: 'Keep it private' },
        { t: 'p', text: 'New buckets have **Block Public Access** switched on, and S3 **encrypts** new objects by default (stores them scrambled, readable only through authorised requests). Leave the block on. To publish a website, put CloudFront in front and let only CloudFront read the bucket.' },
        { t: 'callout', kind: 'mistake', title: 'Switching off the block to fix an error', text: 'An "Access Denied" is usually a missing permission in a policy. Opening the bucket to the world fixes the message and creates a data leak.' },
        { t: 'hand', text: 'Anyone holding a presigned link can use it until it expires. Treat it like a ticket, and keep the lifetime short.' },
        { t: 'quiz', q: 'You need to let a logged-in customer download one private file from S3 for a few minutes. What fits best?', options: ['Generate a presigned URL with a short expiry', 'Make the bucket public', 'Email them an access key', 'Copy the file to an EBS volume'], answer: 0, why: 'A presigned URL grants temporary access to a single object without exposing anything else.' },
        { t: 'h3', text: 'Walkthrough: delete and bring back' },
        { t: 'p', text: 'With versioning on, a delete does not remove anything. It adds a **delete marker** on top.' },
        { t: 'diagram', kind: 'cells', title: 'The versions of one key', caption: 'Leftmost is the current one.', rows: [
          { label: 'upload', cells: ['v1'] },
          { label: 'upload again', cells: ['v2', 'v1'], highlight: [0] },
          { label: 'delete', cells: ['marker', 'v2', 'v1'], highlight: [0] },
          { label: 'remove the marker', cells: ['v2', 'v1'], highlight: [0] },
        ] },
        { t: 'code', lang: 'bash', title: 'Undo an accidental delete', code: `aws s3api list-object-versions --bucket shop-uploads-demo --prefix invoices/invoice.pdf
aws s3api delete-object --bucket shop-uploads-demo --key invoices/invoice.pdf --version-id MARKER_ID`, notes: [
          { line: 1, text: 'Shows Versions and DeleteMarkers with their IDs.' },
          { line: 2, text: 'Deleting the marker itself makes the latest real version current again. Replace MARKER_ID with the ID from the list.' },
        ] },
        { t: 'h', text: 'Versions, classes and lifecycle' },
        { t: 'p', text: 'With **versioning** on, overwriting or deleting keeps the old copy, so mistakes can be undone. Old versions still cost storage. A **storage class** trades price for access speed and retrieval fees.' },
        { t: 'table', title: 'Main S3 storage classes', head: ['Class', 'For data that is'], rows: [
          ['Standard', 'Used often'],
          ['Intelligent-Tiering', 'Unpredictable: S3 moves it between tiers for you'],
          ['Standard-IA', 'Rarely read but needed at once (IA = infrequent access)'],
          ['One Zone-IA', 'Rarely read and easy to recreate, kept in a single zone'],
          ['Glacier classes', 'Archives. Some take minutes or hours to bring back'],
        ] },
        { t: 'code', lang: 'json', title: 'lifecycle.json', code: `{
  "Rules": [
    {
      "ID": "age-out-logs",
      "Status": "Enabled",
      "Filter": { "Prefix": "logs/" },
      "Transitions": [
        { "Days": 30, "StorageClass": "STANDARD_IA" },
        { "Days": 90, "StorageClass": "GLACIER" }
      ],
      "Expiration": { "Days": 365 },
      "NoncurrentVersionExpiration": { "NoncurrentDays": 30 }
    }
  ]
}`,
          notes: [
            { line: 6, text: 'Apply only to keys starting with logs/.' },
            { line: 8, text: 'Move to a cheaper class after 30 days.' },
            { line: 11, text: 'Remove after a year.' },
            { line: 12, text: 'Clean up old versions too, or they pile up unnoticed.' },
          ] },
        { t: 'code', lang: 'bash', title: 'Turn both on', code: `aws s3api put-bucket-versioning --bucket shop-uploads-demo \\
  --versioning-configuration Status=Enabled
aws s3api put-bucket-lifecycle-configuration --bucket shop-uploads-demo \\
  --lifecycle-configuration file://lifecycle.json`,
          notes: [
            { line: 2, text: 's3api exposes the detailed settings; the shorter s3 commands are for moving files.' },
            { line: 4, text: 'file:// tells the CLI to read the value from a local file.' },
          ] },
        { t: 'h', text: 'EBS: disks for instances' },
        { t: 'p', text: 'An **EBS** (Elastic Block Store) volume behaves like a hard disk plugged into an instance, but it travels over the network and can outlive the machine. It lives in one zone. A **snapshot** is a point-in-time backup of a volume, stored across the Region. Later snapshots save only changed blocks, and you can create a volume from one in another zone. The usual general-purpose type is `gp3`.' },
        { t: 'code', lang: 'bash', title: 'Use a new, empty volume (on the instance)', code: `lsblk
sudo mkfs -t xfs /dev/nvme1n1
sudo mkdir -p /data
sudo mount /dev/nvme1n1 /data
sudo blkid /dev/nvme1n1`,
          notes: [
            { line: 1, text: 'List disks. Check carefully which one is the new, empty disk.' },
            { line: 2, text: 'Create a filesystem. This ERASES the disk, so never run it on a volume with data.' },
            { line: 4, text: 'Attach it into the folder tree.' },
            { line: 5, text: 'Shows the UUID, a permanent ID. Use it in /etc/fstab with the nofail option so the disk returns after reboots.' },
          ] },
        { t: 'hand', text: 'A backup you have never restored is a theory. Restore a snapshot into a test volume once and open the files.' },
        { t: 'quiz', q: 'An EBS volume is in zone ap-south-1a and you need its data in ap-south-1b. What do you do?', options: ['Drag the volume to the other zone', 'Snapshot it and create a new volume in the other zone', 'Attach it directly across zones', 'Enable Block Public Access'], answer: 1, why: 'Volumes are tied to one zone; snapshots are Regional and can seed a volume in any zone there.' },
        { t: 'h3', text: 'Follow a file through the lifecycle rule' },
        { t: 'table', title: 'One log object under `logs/`', head: ['Age', 'Class', 'What reading it is like'], rows: [
          ['0 to 29 days', 'Standard', 'Immediate'],
          ['30 to 89 days', 'Standard-IA', 'Immediate, with a retrieval fee'],
          ['90 to 364 days', 'Glacier Flexible Retrieval', 'Restore first, then read'],
          ['365 days', 'Expired', 'Becomes a delete marker; old versions removed 30 days later'],
        ] },
        { t: 'p', text: 'Small objects are a catch: by default S3 does not transition objects under 128 KB, because the move costs more than it saves.' },
        { t: 'h', text: 'Who is allowed in' },
        { t: 'p', text: 'Two kinds of policy can grant S3 access. An **identity policy** is attached to a user or role and says what that identity may do. A **bucket policy** is attached to the bucket and says who may do what to it. Within one account, either one can allow a request, and an explicit Deny in either blocks it. Across two accounts, both sides must agree. Bucket policies are also the place for rules such as "refuse any request that is not encrypted in transit".' },
        { t: 'p', text: 'S3 is also **strongly consistent**: once an upload succeeds, the next read returns the new content. For large files the CLI automatically splits the upload into parts sent in parallel, which is called a **multipart upload**. Interrupted ones can leave hidden parts behind, so add a lifecycle rule that clears incomplete uploads.' },
        { t: 'table', title: 'Storage problems: symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`403 AccessDenied` for a file that does not exist', 'Without list permission S3 will not say "not found"', 'Check the key spelling'],
          ['`BucketAlreadyExists`', 'Someone else has the name', 'Choose a more specific one'],
          ['Presigned link stops working early', 'It was signed with temporary credentials that expired', 'Sign with a shorter life, on demand'],
          ['Storage bill keeps growing', 'Old versions and unfinished uploads', 'Lifecycle rules'],
          ['The new volume is empty after reboot', 'Not listed in `/etc/fstab`', 'Add it by UUID with `nofail`'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Design the storage for a photo app: originals uploaded by users, thumbnails that can be rebuilt, and a PostgreSQL database. A good answer puts originals in S3 with versioning on, thumbnails in S3 with a cheaper rule or simply regenerable, and the database on a managed service or an EBS volume with snapshots. Nothing is public; downloads use presigned URLs or CloudFront.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What is the difference between S3 and EBS?', a: 'S3 is object storage accessed through an API, practically unlimited, spread across zones. EBS is block storage that an instance formats and mounts like a disk, with a fixed provisioned size, tied to one zone.' },
          { q: 'How do you protect S3 data from accidental deletion?', a: 'Enable versioning, restrict delete permissions, optionally use Object Lock for data that must not change, and replicate critical data to another bucket or account.' },
          { q: 'What is instance store?', a: 'Disks physically inside the host machine of some instance types. Very fast, but the data is lost when the instance stops or terminates, so use it only for temporary data.' },
        ] },
        { t: 'keypoints', items: [
          'S3 for objects, EBS for a server\'s disk, EFS for shared folders.',
          'Leave Block Public Access on; share with presigned URLs or CloudFront.',
          'Versioning undoes mistakes; lifecycle rules control cost.',
          'EBS lives in one zone; snapshots move it.',
          'Test your restores.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 5
    {
      id: 'vpc-networking', title: 'VPC: your private network', minutes: 22, part: 'Part 2 · Compute, storage, network',
      summary: 'Subnets, routes and firewalls, explained as the answer to one question: who can reach what?',
      blocks: [
        { t: 'h', text: 'Your own fenced-off network' },
        { t: 'p', text: 'A **VPC** (Virtual Private Cloud) is a private network inside one Region that only you control. Every machine in it gets a private **IP address**, a number identifying it on the network. Each account starts with a **default VPC** so beginners can launch things. Real projects usually design their own.' },
        { t: 'p', text: 'You describe a range of addresses with **CIDR notation**. In `10.0.0.0/16`, the `/16` says the first 16 bits are fixed, leaving 65,536 addresses. A bigger number after the slash means a smaller range: `/24` has 256.' },
        { t: 'analogy', title: 'A gated office campus', text: 'The VPC is the fenced campus. Subnets are buildings, each standing in one part of the grounds. Route tables are the signposts. The internet gateway is the main gate, and only buildings with a signpost to it can be visited from the street. A security group is the guard at each office door.' },
        { t: 'h3', text: 'Reading CIDR without fear' },
        { t: 'p', text: 'An IPv4 address is 32 bits, written as four numbers of 8 bits each. The number after the slash says how many bits are fixed. The rest are free, so the range holds 2 to the power of (32 minus that number) addresses.' },
        { t: 'diagram', kind: 'cells', title: '10.0.1.0/24', rows: [
          { label: 'octet', cells: ['10', '0', '1', '0'] },
          { label: 'bits', cells: ['8', '8', '8', '8'] },
          { label: 'role', cells: ['fixed', 'fixed', 'fixed', 'free'], highlight: [3] },
        ] },
        { t: 'table', title: 'Ranges you will use', head: ['CIDR', 'Addresses', 'Covers'], rows: [
          ['`/16`', '65,536', '`10.0.0.0` to `10.0.255.255`'],
          ['`/20`', '4,096', '`10.0.16.0` to `10.0.31.255` for the block starting at 16'],
          ['`/24`', '256 (251 usable in AWS)', '`10.0.1.0` to `10.0.1.255`'],
          ['`/32`', '1', 'One single address'],
          ['`0.0.0.0/0`', 'All of IPv4', 'Anywhere'],
        ] },
        { t: 'h3', text: 'How a route table chooses' },
        { t: 'p', text: 'Every table has a `local` route for the VPC range, so machines inside can always find each other. When several routes match, the **most specific** one (the longest prefix) wins.' },
        { t: 'table', title: 'A public subnet route table', head: ['Destination', 'Target', 'Used for'], rows: [['`10.0.0.0/16`', '`local`', 'Anything inside the VPC'], ['`0.0.0.0/0`', 'internet gateway', 'Everything else']] },
        { t: 'h', text: 'Subnets and route tables' },
        { t: 'p', text: 'A **subnet** is a slice of the VPC range placed in one Availability Zone. A **route table** is a list of directions: traffic for this range goes that way. An **internet gateway** is the VPC\'s door to the internet.' },
        { t: 'callout', kind: 'remember', title: 'What makes a subnet public', text: 'Not its name. A subnet is **public** if its route table sends `0.0.0.0/0` (everywhere else) to an internet gateway. Without that route it is **private**.' },
        { t: 'diagram', kind: 'tree', title: 'A common two-zone layout', root: { label: 'VPC 10.0.0.0/16', tone: 'amber', children: [
          { label: 'Zone a', children: [
            { label: 'public 10.0.1.0/24', sub: 'load balancer, NAT', tone: 'green' },
            { label: 'private 10.0.11.0/24', sub: 'app servers' },
            { label: 'data 10.0.21.0/24', sub: 'database' },
          ] },
          { label: 'Zone b', children: [
            { label: 'public 10.0.2.0/24', sub: 'load balancer', tone: 'green' },
            { label: 'private 10.0.12.0/24', sub: 'app servers' },
            { label: 'data 10.0.22.0/24', sub: 'database copy' },
          ] },
        ] } },
        { t: 'hand', text: 'AWS keeps five addresses in every subnet for itself, so a /24 gives you 251, not 256. A small interview favourite.' },
        { t: 'code', lang: 'bash', title: 'Build the skeleton', code: `VPC=$(aws ec2 create-vpc --cidr-block 10.0.0.0/16 \\
  --query Vpc.VpcId --output text)
SUBNET=$(aws ec2 create-subnet --vpc-id "$VPC" --cidr-block 10.0.1.0/24 \\
  --availability-zone ap-south-1a --query Subnet.SubnetId --output text)
IGW=$(aws ec2 create-internet-gateway \\
  --query InternetGateway.InternetGatewayId --output text)
aws ec2 attach-internet-gateway --vpc-id "$VPC" --internet-gateway-id "$IGW"
RT=$(aws ec2 create-route-table --vpc-id "$VPC" \\
  --query RouteTable.RouteTableId --output text)
aws ec2 create-route --route-table-id "$RT" \\
  --destination-cidr-block 0.0.0.0/0 --gateway-id "$IGW"
aws ec2 associate-route-table --route-table-id "$RT" --subnet-id "$SUBNET"`,
          notes: [
            { line: 1, text: '$( ) captures the new ID in a shell variable so later commands can use it.' },
            { line: 3, text: 'A subnet belongs to exactly one zone.' },
            { line: 7, text: 'A gateway does nothing until attached to a VPC.' },
            { line: 10, text: 'This route is what turns the subnet public.' },
            { line: 12, text: 'Link the table to the subnet. Machines still need a public IP to be reached.' },
          ] },
        { t: 'h', text: 'Private subnets that need to reach out' },
        { t: 'p', text: 'A private server still needs to download updates. A **NAT gateway** (network address translation) lets machines in private subnets start connections to the internet, while nobody outside can start one to them. It is billed for every hour it exists and for the data through it, so it is a common surprise on learning accounts. Delete it when you finish. A **gateway endpoint** gives private subnets a free direct route to S3 and DynamoDB (an AWS database), skipping the NAT gateway.' },
        { t: 'diagram', kind: 'flow', title: 'Outbound from a private server', direction: 'row', steps: [
          { label: 'App server', sub: 'private subnet', tone: 'gray' },
          { label: 'NAT gateway', sub: 'public subnet', tone: 'amber' },
          { label: 'Internet gateway', sub: 'edge of the VPC', tone: 'amber' },
          { label: 'Internet', tone: 'green' },
        ] },
        { t: 'quiz', q: 'What makes a subnet "public" in AWS?', options: ['The word public in its name', 'Having more than 256 addresses', 'A route to an internet gateway in its route table', 'Being in the first Availability Zone'], answer: 2, why: 'Routing decides it. The name is only a label.' },
        { t: 'h', text: 'Security groups and network ACLs' },
        { t: 'p', text: 'Two kinds of firewall guard the network. A **security group** wraps individual resources. A **network ACL** (access control list) guards a whole subnet.' },
        { t: 'table', title: 'Know the difference cold', head: ['', 'Security group', 'Network ACL'], rows: [
          ['Applies to', 'A resource such as an instance or database', 'Every resource in a subnet'],
          ['Rules', 'Allow only', 'Allow and Deny'],
          ['Memory', '**Stateful**: replies are allowed automatically', '**Stateless**: replies need their own rule'],
          ['Evaluation', 'All rules together', 'In number order, first match wins'],
          ['Typical use', 'Your everyday control', 'An extra coarse block'],
        ] },
        { t: 'p', text: 'The neatest trick: a rule can name another security group as the source. "Allow the database port from the app servers\' group" keeps working however many servers come and go. A **port** is the numbered door a program listens on; PostgreSQL, a popular database, uses 5432.' },
        { t: 'code', lang: 'bash', title: 'Chain the groups', code: `aws ec2 authorize-security-group-ingress --group-id "$WEB_SG" \\
  --protocol tcp --port 443 --cidr 0.0.0.0/0

aws ec2 authorize-security-group-ingress --group-id "$APP_SG" \\
  --protocol tcp --port 3000 --source-group "$WEB_SG"

aws ec2 authorize-security-group-ingress --group-id "$DB_SG" \\
  --protocol tcp --port 5432 --source-group "$APP_SG"`,
          notes: [
            { line: 2, text: 'The front door: HTTPS (encrypted web traffic) from anywhere. Ingress means incoming.' },
            { line: 5, text: 'The app accepts traffic only from the front layer.' },
            { line: 8, text: 'The database accepts traffic only from the app.' },
          ] },
        { t: 'hand', text: 'When a connection hangs and times out inside a VPC, I check security groups first, routes second. A blocked packet gets no reply at all.' },
        { t: 'table', title: 'Debugging "cannot connect"', head: ['Check', 'Question'], rows: [
          ['Address', 'Public or private? Are you using the right one?'],
          ['Route table', 'Is there a path, to a gateway or NAT?'],
          ['Security group', 'Is the port allowed from this source?'],
          ['Network ACL', 'Allowed both ways?'],
          ['On the machine', 'Is the program running and listening?'],
        ] },
        { t: 'quiz', q: 'A network ACL allows incoming web requests but the replies never leave the subnet. Why?', options: ['Network ACLs are stateless, so outgoing replies need their own allow rule', 'Security groups cannot be used with ACLs', 'The VPC range is too large', 'ACLs only work with IPv6'], answer: 0, why: 'Unlike security groups, network ACLs do not remember connections.' },
        { t: 'h3', text: 'Walkthrough: one visitor request through the layers' },
        { t: 'diagram', kind: 'seq', title: 'Visitor to database and back', caption: 'A load balancer shares requests among servers; a later lecture covers it. Replies need no extra rules because security groups are stateful.', actors: ['visitor', 'load balancer (public)', 'app (private)', 'database (data)'], messages: [
          { from: 0, to: 1, text: 'HTTPS 443, allowed from anywhere' },
          { from: 1, to: 2, text: 'port 3000, allowed from the balancer group' },
          { from: 2, to: 3, text: 'port 5432, allowed from the app group' },
          { from: 3, to: 2, text: 'rows', dashed: true },
          { from: 2, to: 1, text: 'response', dashed: true },
          { from: 1, to: 0, text: 'response', dashed: true },
        ] },
        { t: 'p', text: 'Now try to attack it: a stranger who knows the database address sends a packet to port 5432. The database has no public IP, its subnet has no route from the internet gateway, and its security group only trusts the app group. Three separate locks.' },
        { t: 'h3', text: 'Connecting a VPC to other networks' },
        { t: 'table', title: 'The usual options', head: ['You need to connect', 'Use', 'Note'], rows: [
          ['Two VPCs', 'VPC peering', 'Not transitive: A to B and B to C does not give A to C. Ranges must not overlap'],
          ['Many VPCs and offices', 'Transit Gateway', 'A central hub that everything attaches to once'],
          ['An office over the internet', 'Site-to-Site VPN', 'An encrypted tunnel, quick to set up'],
          ['An office over a private line', 'Direct Connect', 'Steadier and faster, takes weeks to order'],
          ['One service in another VPC', 'PrivateLink', 'Exposes just that service, not the whole network'],
        ] },
        { t: 'diagram', kind: 'graph', title: 'Peering does not pass traffic on', caption: 'A cannot reach C through B. Peer A with C, or use a Transit Gateway.', nodes: [
          { id: 'a', label: 'VPC A', x: 12, y: 50, tone: 'violet' },
          { id: 'b', label: 'VPC B', x: 50, y: 50, tone: 'cyan' },
          { id: 'c', label: 'VPC C', x: 88, y: 50, tone: 'amber' },
        ], edges: [{ from: 'a', to: 'b', label: 'peered', directed: true }, { from: 'b', to: 'c', label: 'peered', directed: true }] },
        { t: 'h', text: 'Plan the addresses once' },
        { t: 'p', text: 'Choose ranges with the future in mind. Two networks with overlapping addresses cannot be peered, and an office network that uses the same range will clash when you connect it. Give each environment its own block, for example `10.0.0.0/16` for production and `10.1.0.0/16` for staging (the rehearsal copy). Leave unused gaps for new subnets.' },
        { t: 'p', text: 'To see what is really happening, turn on **VPC Flow Logs**. They record which addresses and ports talked, and whether the traffic was accepted or rejected. They do not record the content. A line marked `REJECT` quickly proves that a firewall rule, not your code, is the problem.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Work out on paper: how many addresses in `10.0.4.0/22`, and does `10.0.6.200` belong to it? Correct answers: 1,024 addresses, running from `10.0.4.0` to `10.0.7.255`, so yes. Then say which route `10.0.6.200` takes from inside a `10.0.0.0/16` VPC: the `local` one.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'How does an instance in a private subnet reach the internet?', a: 'Its route table sends outbound traffic to a NAT gateway in a public subnet, which forwards it through the internet gateway. Inbound connections cannot be started from outside.' },
          { q: 'What is VPC peering and when would you use a Transit Gateway?', a: 'Peering connects two VPCs privately, one to one, and is not transitive: A to B and B to C does not give A to C. A Transit Gateway is a hub that connects many VPCs and office networks.' },
          { q: 'Where would you put a database?', a: 'In private subnets across at least two zones, with no public access, and a security group that allows only the application group on the database port.' },
        ] },
        { t: 'keypoints', items: [
          'A VPC is your private network; subnets live in one zone each.',
          'A route to an internet gateway makes a subnet public.',
          'NAT gateways give outbound access and cost money while they exist.',
          'Security groups are stateful; network ACLs are stateless.',
          'Chain security groups so each layer trusts only the one before.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 6
    {
      id: 'load-balancing-scaling', title: 'Load balancing and auto scaling', minutes: 21, part: 'Part 3 · Scale and data',
      summary: 'Spread traffic over several servers, replace the sick ones automatically, and grow only when needed.',
      blocks: [
        { t: 'h', text: 'One server is a single point of failure' },
        { t: 'p', text: 'If your only server crashes, your site is gone. If it gets popular, it slows to a crawl. The answer to both is several identical servers with something in front to share the work.' },
        { t: 'p', text: 'A **load balancer** receives every request and passes it to one of the healthy servers behind it. AWS calls the family **Elastic Load Balancing**. An **Auto Scaling group** (ASG) keeps the right number of instances running.' },
        { t: 'diagram', kind: 'graph', title: 'The classic web setup', nodes: [
          { id: 'u', label: 'users', x: 6, y: 50, tone: 'gray' },
          { id: 'lb', label: 'load balancer', x: 32, y: 50, tone: 'amber' },
          { id: 'a', label: 'server, zone a', x: 65, y: 18, tone: 'green' },
          { id: 'b', label: 'server, zone b', x: 65, y: 82, tone: 'green' },
          { id: 'db', label: 'database', x: 94, y: 50, tone: 'amber' },
        ], edges: [
          { from: 'u', to: 'lb', label: 'HTTPS', directed: true },
          { from: 'lb', to: 'a', directed: true },
          { from: 'lb', to: 'b', directed: true },
          { from: 'a', to: 'db', directed: true },
          { from: 'b', to: 'db', directed: true },
        ] },
        { t: 'analogy', title: 'Queue manager at a bank', text: 'Customers join one queue at the door. A manager sends each to an open counter and skips any counter with its blind down. When the queue grows, more counters open; when the bank empties, some close. The load balancer is the manager. The Auto Scaling group decides how many counters are staffed.' },
        { t: 'diagram', kind: 'seq', title: 'One request through the balancer', actors: ['visitor', 'ALB', 'server A', 'server B'], messages: [
          { from: 1, to: 2, text: 'health check: GET /health' },
          { from: 2, to: 1, text: '200', dashed: true },
          { from: 1, to: 3, text: 'health check: GET /health' },
          { from: 3, to: 1, text: 'no answer', dashed: true },
          { from: 0, to: 1, text: 'GET /products' },
          { from: 1, to: 2, text: 'forward (B is marked unhealthy)' },
          { from: 2, to: 1, text: '200 and the page', dashed: true },
          { from: 1, to: 0, text: '200 and the page', dashed: true },
        ] },
        { t: 'p', text: 'The visitor only ever sees the balancer. The balancer opens its own connection to a server, so the server sees the balancer as the caller and finds the real visitor address in the `X-Forwarded-For` header.' },
        { t: 'h', text: 'Which load balancer?' },
        { t: 'p', text: '**HTTP** is the request and response language of the web, and **TCP** is the lower-level connection it runs over. Load balancers work at one of these two levels.' },
        { t: 'table', title: 'The two you will meet', head: ['', 'Application Load Balancer (ALB)', 'Network Load Balancer (NLB)'], rows: [
          ['Understands', 'HTTP and HTTPS', 'TCP and UDP (connectionless packets)'],
          ['Can route by', 'Web address path or host name', 'Port number'],
          ['Choose it for', 'Websites and APIs', 'Very high volume, non-web protocols, fixed IP addresses'],
        ] },
        { t: 'p', text: 'An ALB has three pieces. A **listener** waits on a port. **Rules** decide where a request goes. A **target group** is the set of servers that can receive it, together with a **health check**: a request the balancer sends again and again to see whether each server is well.' },
        { t: 'code', lang: 'bash', title: 'Target group, balancer, listener', code: `TG=$(aws elbv2 create-target-group --name shop-web \\
  --protocol HTTP --port 80 --vpc-id "$VPC" --health-check-path /health \\
  --query "TargetGroups[0].TargetGroupArn" --output text)

ALB=$(aws elbv2 create-load-balancer --name shop-alb \\
  --subnets "$PUBLIC_A" "$PUBLIC_B" --security-groups "$WEB_SG" \\
  --query "LoadBalancers[0].LoadBalancerArn" --output text)

aws elbv2 create-listener --load-balancer-arn "$ALB" \\
  --protocol HTTPS --port 443 --certificates CertificateArn="$CERT" \\
  --default-actions Type=forward,TargetGroupArn="$TG"`,
          notes: [
            { line: 2, text: 'The app must answer 200 (success) on /health, or the server is treated as broken.' },
            { line: 6, text: 'An ALB needs subnets in at least two zones.' },
            { line: 10, text: 'A certificate proves your site\'s identity for HTTPS. AWS Certificate Manager (ACM) issues and renews them.' },
          ] },
        { t: 'p', text: 'The balancer gets a long AWS hostname. To use your own domain, you point it there with **Route 53**, the AWS service for **DNS**, which translates names into addresses.' },
        { t: 'hand', text: 'Make /health cheap and honest. If it checks every downstream service, one slow database can mark all your servers dead at once.' },
        { t: 'quiz', q: 'A load balancer stops sending traffic to one server although the machine is running. What is the likeliest reason?', options: ['The server is too new', 'DNS has cached the server', 'The instance type is too large', 'The server is failing its health check'], answer: 3, why: 'Targets that fail health checks are taken out of rotation until they pass again.' },
        { t: 'h3', text: 'Listener rules, read top to bottom' },
        { t: 'table', title: 'How an ALB might route one domain', head: ['Priority', 'If the request', 'Then'], rows: [
          ['10', 'path is `/api/*`', 'forward to the API target group'],
          ['20', 'path is `/images/*`', 'forward to the image target group'],
          ['default', 'anything else', 'forward to the web target group'],
        ] },
        { t: 'h3', text: 'How a target becomes healthy' },
        { t: 'diagram', kind: 'graph', title: 'Target health states', nodes: [
          { id: 'i', label: 'initial', x: 10, y: 50, tone: 'violet' },
          { id: 'h', label: 'healthy', x: 48, y: 20, tone: 'cyan' },
          { id: 'u', label: 'unhealthy', x: 48, y: 80, tone: 'amber' },
          { id: 'd', label: 'draining', x: 90, y: 50, tone: 'green' },
        ], edges: [
          { from: 'i', to: 'h', label: 'enough checks pass', directed: true },
          { from: 'i', to: 'u', label: 'checks fail', directed: true },
          { from: 'h', to: 'u', label: 'fails in a row', directed: true },
          { from: 'u', to: 'h', label: 'passes in a row', directed: true },
          { from: 'h', to: 'd', label: 'being removed', directed: true },
        ] },
        { t: 'h', text: 'Auto Scaling groups' },
        { t: 'p', text: 'First you write a **launch template**: the saved choices for a new instance (image, type, security group, role, user data). The group then creates instances from it and holds the count between a minimum and a maximum.' },
        { t: 'code', lang: 'bash', title: 'A group of 2 to 6 web servers', code: `aws autoscaling create-auto-scaling-group \\
  --auto-scaling-group-name shop-web \\
  --launch-template LaunchTemplateName=shop-web,Version='$Latest' \\
  --min-size 2 --max-size 6 --desired-capacity 2 \\
  --vpc-zone-identifier "$PRIVATE_A,$PRIVATE_B" \\
  --target-group-arns "$TG" \\
  --health-check-type ELB --health-check-grace-period 120`,
          notes: [
            { line: 3, text: 'Create this launch template beforehand. $Latest picks its newest version.' },
            { line: 4, text: 'Never fewer than 2, never more than 6. The maximum also caps your bill.' },
            { line: 5, text: 'Subnets in two zones, so instances are spread out.' },
            { line: 6, text: 'New instances join the balancer automatically.' },
            { line: 7, text: 'Replace instances the balancer reports as unhealthy, after giving them 120 seconds to boot.' },
          ] },
        { t: 'code', lang: 'bash', title: 'Scale to keep CPU near 50 percent', code: `aws autoscaling put-scaling-policy \\
  --auto-scaling-group-name shop-web --policy-name cpu-50 \\
  --policy-type TargetTrackingScaling \\
  --target-tracking-configuration '{"PredefinedMetricSpecification":{"PredefinedMetricType":"ASGAverageCPUUtilization"},"TargetValue":50}'`,
          notes: [
            { line: 3, text: 'Target tracking works like a thermostat: name the value you want and the group adjusts.' },
            { line: 4, text: 'Average processor use across the group. AWS creates the alarms that trigger the changes.' },
          ] },
        { t: 'table', title: 'Kinds of scaling', head: ['Kind', 'Use when'], rows: [
          ['Target tracking', 'Load follows a measurable number. Start here'],
          ['Step scaling', 'You want bigger jumps for bigger problems'],
          ['Scheduled', 'You know the pattern, such as a sale at 10 am'],
          ['Predictive', 'Traffic repeats daily and you want capacity ready early'],
        ] },
        { t: 'h3', text: 'Walkthrough: a busy hour with target 50 percent' },
        { t: 'p', text: 'Target tracking aims to keep the **average** near the target. As a rough guide, the needed count is current count times current average divided by the target, rounded up.' },
        { t: 'table', title: 'The group (min 2, max 6) through a spike', head: ['Time', 'Instances', 'Average CPU', 'What the group does'], rows: [
          ['10:00', '2', '45%', 'Nothing'],
          ['10:05', '2', '90%', '2 x 90 / 50 = 3.6, so scale out to 4'],
          ['10:10', '4', '48%', 'Hold: close to the target'],
          ['10:30', '4', '95%', '4 x 95 / 50 = 7.6, but the maximum is 6'],
          ['12:00', '6', '15%', 'Scale in gradually towards 2'],
        ] },
        { t: 'p', text: 'The real service uses CloudWatch alarms with warm-up periods and scales in more cautiously than it scales out, so the exact times differ. The shape is what matters, including the ceiling at 10:30: at the maximum, users start to feel it.' },
        { t: 'h', text: 'Stateless servers' },
        { t: 'p', text: 'For this to work, any server must be able to handle any request. Nothing important may live only on one machine, because that machine can vanish. Such servers are called **stateless**.' },
        { t: 'compare', left: { title: 'Breaks when scaled', tone: 'bad', items: ['Uploads saved to the local disk', 'Login sessions kept in the app memory', 'A scheduled job running on every copy', 'Logs only on the machine'] }, right: { title: 'Scales cleanly', tone: 'good', items: ['Uploads go to S3', 'Sessions in a database or a cache (a fast in-memory store)', 'One scheduler, outside the web group', 'Logs shipped to a central service'] } },
        { t: 'hand', text: '"Users keep getting logged out" right after adding a second server is the textbook sign of sessions stored in memory.' },
        { t: 'h', text: 'Releasing a new version' },
        { t: 'p', text: 'Do not log in and edit running servers. Publish a new launch template version, then start an **instance refresh**: the group replaces instances a few at a time, keeping enough healthy ones to serve.' },
        { t: 'code', lang: 'bash', title: 'Roll the fleet', code: `aws autoscaling start-instance-refresh \\
  --auto-scaling-group-name shop-web \\
  --preferences MinHealthyPercentage=100,MaxHealthyPercentage=150`,
          notes: [
            { line: 3, text: 'Add new instances before removing old ones, so capacity never drops.' },
          ] },
        { t: 'quiz', q: 'You terminate one instance by hand in an Auto Scaling group with desired capacity 3. What happens?', options: ['The group stays at 2', 'The group launches a replacement to return to 3', 'The whole group is deleted', 'The load balancer is removed'], answer: 1, why: 'The group constantly works to match the desired capacity.' },
        { t: 'h', text: 'Finishing work before leaving' },
        { t: 'p', text: 'When an instance is removed, the balancer first stops sending it new requests and waits for current ones to finish. This is called **connection draining**, set on the target group as the **deregistration delay**. Your app should cooperate: on the stop signal, finish what it is doing and then exit. Without this, every release or scale-in cuts some users off halfway.' },
        { t: 'table', title: 'Balancer and group problems', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['503 from the ALB', 'No registered or healthy targets', 'Check target health and its reason'],
          ['502', 'The target closed the connection or sent a bad reply', 'App logs, port and protocol'],
          ['504', 'The target answered too slowly', 'Speed up, or move the work to a queue'],
          ['Instances launch and die in a loop', 'Health check starts before the app is ready, or the path is wrong', 'Raise the grace period, fix the path'],
          ['The group never scales', 'No scaling policy, or already at the maximum', 'Add one; review `max-size`'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'A group has min 2, max 10 and target 60 percent. It runs 3 instances at 90 percent average. How many should it move to? A correct answer: 3 x 90 / 60 = 4.5, rounded up to 5. Then say what happens to the average if the maximum had been 4: it stays near 68 percent, above target.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What is the difference between vertical and horizontal scaling?', a: 'Vertical scaling makes one machine bigger; it is simple but has a ceiling and usually needs a restart. Horizontal scaling adds more machines behind a balancer; it needs stateless design and gives fault tolerance.' },
          { q: 'How do you make a web application highly available on AWS?', a: 'An ALB across at least two zones, an Auto Scaling group spanning those zones with a minimum of two, health checks, stateless servers and a Multi-AZ database.' },
          { q: 'Your group keeps launching and terminating instances. Why?', a: 'Usually the new instances fail health checks: the app does not start, the health path or port is wrong, the security group blocks the balancer, or the grace period is shorter than the boot time.' },
        ] },
        { t: 'keypoints', items: [
          'A load balancer spreads requests over healthy targets.',
          'ALB for web traffic, NLB for lower-level or extreme volume.',
          'An ASG keeps the count right and replaces failures.',
          'Scaling only works if servers are stateless.',
          'Release by replacing instances, not editing them.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 7
    {
      id: 'rds-and-dynamodb', title: 'Databases: RDS and DynamoDB', minutes: 22, part: 'Part 3 · Scale and data',
      summary: 'Let AWS operate your database, and choose between tables with SQL and a key-based store built for scale.',
      blocks: [
        { t: 'h', text: 'Why not install your own?' },
        { t: 'p', text: 'A **database** is a program that stores data safely and answers questions about it. You can install one on EC2, but then backups, updates, failover and disk space are your job, including at night. A managed database hands most of that to AWS.' },
        { t: 'table', title: 'Two different ideas', head: ['', 'RDS (relational)', 'DynamoDB (key-value and document)'], rows: [
          ['Data shape', 'Tables with fixed columns and links between them', 'Items with a key; other fields can vary'],
          ['How you ask', '**SQL**, a query language', 'Requests by key through the AWS API'],
          ['Strength', 'Flexible questions, joins, transactions', 'Steady fast response at very large scale'],
          ['You manage', 'Instance size, storage, settings', 'Almost nothing but the data design'],
          ['Watch out for', 'Connection limits, vertical size limits', 'Questions you did not design the keys for'],
        ] },
        { t: 'analogy', title: 'A filing office and a cloakroom', text: 'A relational database is a filing office: cabinets with fixed forms, and a clerk who can cross-reference them to answer almost any question. DynamoDB is a cloakroom: hand in your ticket number and your coat appears at once, however big the crowd. Asking the cloakroom for "all blue coats" means walking past every hanger.' },
        { t: 'h', text: 'RDS' },
        { t: 'p', text: '**RDS** (Relational Database Service) runs engines such as PostgreSQL, MySQL, MariaDB, Oracle and SQL Server. **Aurora** is AWS\'s own engine, compatible with PostgreSQL and MySQL, with a different storage design. You get a hostname to connect to; you cannot log in to the machine underneath.' },
        { t: 'code', lang: 'bash', title: 'A private PostgreSQL database', code: `aws rds create-db-instance \\
  --db-instance-identifier shop-db \\
  --engine postgres \\
  --db-instance-class db.t4g.micro \\
  --allocated-storage 20 \\
  --master-username shopadmin \\
  --manage-master-user-password \\
  --db-subnet-group-name shop-data \\
  --vpc-security-group-ids "$DB_SG" \\
  --no-publicly-accessible \\
  --storage-encrypted \\
  --backup-retention-period 7 \\
  --multi-az \\
  --deletion-protection`,
          notes: [
            { line: 4, text: 'The size of the database server.' },
            { line: 7, text: 'AWS generates the password and keeps it in Secrets Manager, a service that stores secrets and rotates them. It never appears in your command history.' },
            { line: 8, text: 'A subnet group lists the private subnets (two zones or more) the database may use. Create it first.' },
            { line: 10, text: 'No public address.' },
            { line: 12, text: 'Keep automatic backups for 7 days.' },
            { line: 13, text: 'Keep a standby in another zone. This costs more; skip it for practice.' },
            { line: 14, text: 'Refuse deletion until this is switched off.' },
          ] },
        { t: 'h3', text: 'Standby or read replica?' },
        { t: 'diagram', kind: 'graph', title: 'Two kinds of copy', nodes: [
          { id: 'app', label: 'app', x: 8, y: 50, tone: 'gray' },
          { id: 'pri', label: 'primary (zone a)', x: 45, y: 50, tone: 'green' },
          { id: 'stb', label: 'standby (zone b)', x: 85, y: 15, tone: 'amber' },
          { id: 'rep', label: 'read replica', x: 85, y: 85, tone: 'amber' },
        ], edges: [
          { from: 'app', to: 'pri', label: 'writes', directed: true },
          { from: 'pri', to: 'stb', label: 'synchronous', directed: true },
          { from: 'pri', to: 'rep', label: 'asynchronous', directed: true },
          { from: 'app', to: 'rep', label: 'reads', directed: true },
        ] },
        { t: 'p', text: 'A **Multi-AZ** standby receives every change before it is confirmed (synchronous), and takes over automatically if the primary fails. In the classic setup it serves no traffic. A **read replica** copies changes a moment later (asynchronous) to spread out reading work, so it can be slightly behind. Backups are a third thing: **point-in-time recovery** creates a **new** database as it was at a chosen moment, which saves you when someone deletes the wrong rows.' },
        { t: 'hand', text: 'A standby faithfully copies your mistake too. High availability and backup answer different bad days, and you need both.' },
        { t: 'quiz', q: 'Someone runs a bad command that deletes half a table in a Multi-AZ database. What recovers the data?', options: ['Failing over to the standby', 'Rebooting the primary', 'Adding a read replica', 'Restoring from a backup to a point before the mistake'], answer: 3, why: 'The standby has the same deletion. Only a backup or point-in-time restore goes back in time.' },
        { t: 'h3', text: 'What happens during a Multi-AZ failover' },
        { t: 'diagram', kind: 'seq', title: 'The primary fails', actors: ['app', 'endpoint name', 'primary', 'standby'], messages: [
          { from: 0, to: 1, text: 'connect to shop-db endpoint' },
          { from: 1, to: 2, text: 'points here' },
          { from: 2, to: 3, text: 'every commit is copied before it is confirmed' },
          { from: 2, to: 2, text: 'failure' },
          { from: 1, to: 3, text: 'AWS repoints the name to the standby' },
          { from: 0, to: 1, text: 'reconnect' },
          { from: 1, to: 3, text: 'now the primary' },
        ] },
        { t: 'p', text: 'The application keeps using the same hostname. Open connections break, though, so your code must reconnect, and must not remember the old IP address.' },
        { t: 'h', text: 'DynamoDB' },
        { t: 'p', text: '**DynamoDB** stores **items** (like rows) in tables. Each item is found by its **primary key**. The **partition key** decides where the item is stored. An optional **sort key** orders the items that share a partition key. One item may be at most 400 KB.' },
        { t: 'diagram', kind: 'cells', title: 'An orders table', caption: 'All orders of one customer sit together, ordered by time.', rows: [
          { label: 'partition: customerId', cells: ['C7', 'C7', 'C7', 'C9'], highlight: [0, 1, 2] },
          { label: 'sort: orderedAt', cells: ['2026-10-02', '2026-11-15', '2026-12-01', '2026-12-03'] },
          { label: 'total', cells: ['450', '1200', '300', '990'] },
        ] },
        { t: 'code', lang: 'bash', title: 'Create and query', code: `aws dynamodb create-table --table-name orders \\
  --attribute-definitions AttributeName=customerId,AttributeType=S \\
      AttributeName=orderedAt,AttributeType=S \\
  --key-schema AttributeName=customerId,KeyType=HASH \\
      AttributeName=orderedAt,KeyType=RANGE \\
  --billing-mode PAY_PER_REQUEST

aws dynamodb put-item --table-name orders --item \\
  '{"customerId":{"S":"C7"},"orderedAt":{"S":"2026-12-01"},"total":{"N":"300"}}'

aws dynamodb query --table-name orders \\
  --key-condition-expression "customerId = :c AND orderedAt >= :d" \\
  --expression-attribute-values '{":c":{"S":"C7"},":d":{"S":"2026-11-01"}}'`,
          notes: [
            { line: 2, text: 'Only key fields are declared. S means string (text), N number.' },
            { line: 4, text: 'HASH is the partition key and RANGE is the sort key.' },
            { line: 6, text: 'On-demand billing: pay per read and write. The other mode, provisioned, reserves a rate in advance.' },
            { line: 11, text: 'A query reads one partition. It is fast and cheap.' },
          ] },
        { t: 'p', text: 'A **scan** reads the whole table and filters afterwards, so it gets slower and costlier as data grows. To look items up by another field, add a **global secondary index** (GSI), a second copy arranged by a different key. By default reads are **eventually consistent**, meaning they may miss a write from a moment ago; you can ask for a strongly consistent read on the table itself.' },
        { t: 'hand', text: 'With SQL you design tables and invent queries later. With DynamoDB, list the queries first and design keys to serve them.' },
        { t: 'quiz', q: 'In DynamoDB, which choice makes a poor partition key for a busy orders table?', options: ['Customer ID', 'Order ID', 'A status field with only the values new and done', 'Device ID'], answer: 2, why: 'With only two values, traffic piles into very few partitions. A good partition key has many values that are used evenly.' },
        { t: 'h3', text: 'Walkthrough: how a query uses the keys' },
        { t: 'p', text: 'The query above asks for customer `C7` since `2026-11-01`.' },
        { t: 'diagram', kind: 'flow', title: 'Finding the items', steps: [
          { label: 'hash C7', sub: 'picks one partition', tone: 'violet' },
          { label: 'go to that partition', sub: 'others are never read', tone: 'cyan' },
          { label: 'items sorted by orderedAt', tone: 'amber' },
          { label: 'start at 2026-11-01', sub: 'jump, not search', tone: 'green' },
          { label: 'return 2 items', sub: '11-15 and 12-01', tone: 'pink' },
        ] },
        { t: 'table', title: 'Can the keys answer this?', head: ['Question', 'How', 'Cost'], rows: [
          ['Orders of C7', 'Query on the partition key', 'Cheap'],
          ['Orders of C7 in December', 'Query with a sort key condition', 'Cheapest'],
          ['All orders over 1000', 'Scan, or a new index designed for it', 'Reads everything'],
          ['The newest order of C7', 'Query, reverse order, limit 1', 'One item'],
        ] },
        { t: 'h', text: 'Connect from the app' },
        { t: 'p', text: 'From a machine allowed by the database security group, you connect to the RDS hostname like to any server. Ask for the connection to be encrypted, and let AWS tell you the address and where the password is kept.' },
        { t: 'code', lang: 'bash', title: 'Find the address and connect', code: `aws rds describe-db-instances --db-instance-identifier shop-db \\
  --query "DBInstances[0].[Endpoint.Address,MasterUserSecret.SecretArn]"
aws secretsmanager get-secret-value --secret-id "$SECRET_ARN" \\
  --query SecretString --output text
psql "host=$DB_HOST port=5432 dbname=postgres user=shopadmin sslmode=require"`,
          notes: [
            { line: 2, text: 'Returns the hostname (called the endpoint) and the ARN of the stored password.' },
            { line: 3, text: 'Reads the secret. It prints the password, so do this only on your own screen.' },
            { line: 5, text: 'psql is the PostgreSQL command line client. sslmode=require encrypts the connection.' },
          ] },
        { t: 'table', title: 'Common database trouble', head: ['Symptom', 'Cause and fix'], rows: [
          ['Connection times out', 'Security group does not allow the app, or you are outside the VPC'],
          ['Too many connections', 'Each app copy holds many: use a connection pool (a shared, reused set) or RDS Proxy'],
          ['Storage full', 'Turn on storage autoscaling and alarm on free space'],
          ['Slow queries', 'Missing index (a lookup structure); check the database performance tools before buying a bigger server'],
        ] },
        { t: 'h3', text: 'The same question in SQL' },
        { t: 'code', lang: 'sql', title: 'In RDS you can ask anything later', code: `SELECT customer_id, SUM(total) AS spent
FROM orders
WHERE ordered_at >= '2026-11-01'
GROUP BY customer_id
ORDER BY spent DESC;`, notes: [
          { line: 1, text: 'SUM adds up the totals of each group.' },
          { line: 3, text: 'Any column may be filtered; an index makes it fast.' },
          { line: 4, text: 'One result row per customer.' },
        ] },
        { t: 'p', text: 'DynamoDB has no joins or grouping of this kind. You would keep a running total as you write, or export the data to an analysis tool. That is the real trade you make for its scale.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'You are storing chat messages. Choose a partition key and sort key so that "the last 20 messages of a room" is one cheap query. A correct answer: partition key `roomId`, sort key `sentAt` (plus something unique to avoid collisions), query in reverse order with a limit of 20. Then name one question these keys cannot answer cheaply, such as "all messages by one user".' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'Multi-AZ versus read replica?', a: 'Multi-AZ is for availability: synchronous copy and automatic failover. A read replica is for read scaling: asynchronous, possibly lagging, readable, and promotable by hand.' },
          { q: 'When would you choose DynamoDB over RDS?', a: 'When access patterns are known and key-based, scale or spikiness is high, and you want no servers to manage. Choose RDS when you need ad hoc queries, joins and relational integrity.' },
          { q: 'How should an application get the database password?', a: 'From Secrets Manager (or Systems Manager Parameter Store) at run time, using its IAM role. Never hard-code it.' },
        ] },
        { t: 'keypoints', items: [
          'Managed databases take over patching, backups and failover.',
          'Keep databases in private subnets.',
          'Standby for availability, replica for reads, backups for mistakes.',
          'DynamoDB design starts from the queries.',
          'Query by key; avoid scans.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 8
    {
      id: 'lambda-serverless', title: 'Lambda and serverless', minutes: 21, part: 'Part 4 · Modern runtimes',
      summary: 'Run code only when something happens, with no servers to look after, and know where that model hurts.',
      blocks: [
        { t: 'h', text: 'Code that waits for events' },
        { t: 'p', text: '**Serverless** does not mean there are no servers. It means you never see or manage them. With **AWS Lambda** you upload a **function**, a small piece of code, and AWS runs it when an **event** happens: a file uploaded, a web request, a message arriving, a timer firing. You pay for requests and running time, not for waiting.' },
        { t: 'diagram', kind: 'flow', title: 'Event in, work out', direction: 'row', steps: [
          { label: 'Event source', sub: 'S3, queue, web request, schedule', tone: 'gray' },
          { label: 'Lambda function', sub: 'your handler runs', tone: 'amber' },
          { label: 'Other services', sub: 'database, S3, email', tone: 'green' },
        ] },
        { t: 'code', lang: 'python', title: 'app.py: record every new upload', code: `import os
import urllib.parse
import boto3

table = boto3.resource("dynamodb").Table(os.environ["TABLE_NAME"])

def handler(event, context):
    for record in event["Records"]:
        bucket = record["s3"]["bucket"]["name"]
        key = urllib.parse.unquote_plus(record["s3"]["object"]["key"])
        size = record["s3"]["object"].get("size", 0)
        table.put_item(Item={"fileKey": f"{bucket}/{key}", "size": size})
        print(f"recorded {key} ({size} bytes)")
    return {"processed": len(event["Records"])}`,
          notes: [
            { line: 3, text: 'boto3 is the AWS SDK for Python. The Lambda Python runtime includes it.' },
            { line: 5, text: 'Created outside the handler, so warm runs reuse it. The table name comes from an environment variable, a setting passed in from outside.' },
            { line: 7, text: 'The handler is the function Lambda calls. event carries the details.' },
            { line: 10, text: 'File names arrive encoded, with spaces as +. Decode them.' },
            { line: 12, text: 'Writing the same key twice gives the same result, so a repeat does no harm.' },
            { line: 13, text: 'Anything printed lands in CloudWatch Logs, the AWS log store.' },
          ] },
        { t: 'code', lang: 'bash', title: 'Deploy and try it', code: `zip function.zip app.py
aws lambda create-function --function-name record-upload \\
  --runtime python3.14 --handler app.handler --zip-file fileb://function.zip \\
  --role arn:aws:iam::123456789012:role/record-upload \\
  --environment "Variables={TABLE_NAME=files}" --timeout 30 --memory-size 256
aws lambda invoke --function-name record-upload \\
  --cli-binary-format raw-in-base64-out \\
  --payload file://test-event.json out.json`,
          notes: [
            { line: 3, text: 'app.handler means the function handler in app.py. A runtime is the language environment.' },
            { line: 4, text: 'The execution role: what the code may do. It needs to write to the table and to logs.' },
            { line: 5, text: 'Give up after 30 seconds. More memory also means more processor.' },
            { line: 8, text: 'A sample event you write by hand, copying the S3 record shape.' },
          ] },
        { t: 'p', text: 'To fire it on real uploads, you add an S3 **event notification** on the bucket (the console does this under the function\'s Add trigger button, and grants S3 permission to call it).' },
        { t: 'callout', kind: 'warn', title: 'The infinite loop that bills you', text: 'A function triggered by a bucket that writes a file back into the **same** bucket triggers itself again, and again. Write results to a different bucket.' },
        { t: 'hand', text: 'I always set a timeout on purpose. The default is only 3 seconds, and the symptom is a function that mysteriously stops halfway.' },
        { t: 'analogy', title: 'A taxi rank, not a chauffeur', text: 'A server is a chauffeur you pay all day whether or not you travel. A Lambda function is a taxi: it appears when called, you pay for the ride, and if a hundred people call at once, a hundred taxis come, up to the number the city allows. The first one after a quiet night takes a moment longer to arrive.' },
        { t: 'h3', text: 'The event your handler receives' },
        { t: 'code', lang: 'json', title: 'test-event.json', code: `{
  "Records": [
    {
      "s3": {
        "bucket": { "name": "shop-uploads-demo" },
        "object": { "key": "invoices/June+report.pdf", "size": 2048 }
      }
    }
  ]
}`, notes: [{ line: 3, text: 'A list, because one event may carry several records.' }, { line: 7, text: 'The space in the file name arrives as +.' }] },
        { t: 'table', title: 'Walkthrough: values inside the handler', head: ['Variable', 'Value'], rows: [
          ['`bucket`', '`shop-uploads-demo`'],
          ['`key` before decoding', '`invoices/June+report.pdf`'],
          ['`key` after `unquote_plus`', '`invoices/June report.pdf`'],
          ['`size`', '`2048`'],
          ['Item written', '`fileKey = shop-uploads-demo/invoices/June report.pdf`'],
          ['Return value', '`{"processed": 1}`'],
        ] },
        { t: 'h', text: 'Warm and cold starts' },
        { t: 'p', text: 'AWS runs your code inside an **execution environment**. Creating a new one takes extra time, called a **cold start**. The environment is then reused for a while, so later calls are fast. Each environment of a standard function handles one request at a time. The number running at once is your **concurrency**.' },
        { t: 'diagram', kind: 'seq', title: 'First call versus the next', actors: ['Caller', 'Lambda', 'Environment'], messages: [
          { from: 0, to: 1, text: 'request 1' },
          { from: 1, to: 2, text: 'create, load code (cold start)' },
          { from: 2, to: 0, text: 'response, slower', dashed: true },
          { from: 0, to: 1, text: 'request 2' },
          { from: 1, to: 2, text: 'reuse (warm)' },
          { from: 2, to: 0, text: 'response, fast', dashed: true },
        ] },
        { t: 'table', title: 'Limits that shape designs', head: ['Setting', 'Value', 'Consequence'], rows: [
          ['Maximum timeout', '30 minutes for standard functions (it was 15 until November 2026)', 'Longer jobs need another approach'],
          ['Memory', '128 MB to 10,240 MB', 'Processor power grows with it'],
          ['Concurrency per Region', '1,000 by default, lower for new accounts', 'A spike can be throttled (refused for now)'],
          ['Direct request and response size', '6 MB each', 'Pass large files through S3'],
        ] },
        { t: 'h3', text: 'How much concurrency do you need?' },
        { t: 'p', text: 'Concurrency is roughly **requests per second times seconds per request**.' },
        { t: 'table', title: 'Same traffic, different speed', head: ['Requests per second', 'Duration', 'Concurrent environments'], rows: [['100', '0.2 s', '20'], ['100', '2 s', '200'], ['1000', '2 s', '2000, above the default limit of 1,000']] },
        { t: 'p', text: 'So making a function faster is also how you stay under the limit. You can **reserve** concurrency for one function, which both guarantees it and caps it, protecting a small database from a flood.' },
        { t: 'h', text: 'Queues, retries and doing things twice' },
        { t: 'p', text: '**SQS** (Simple Queue Service) is a **queue**: producers add messages and workers take them when ready. Putting a queue between a busy source and a function smooths spikes. Events can be delivered more than once and failures are retried, so your code must be **idempotent**: running it twice has the same effect as once. Messages that keep failing should move to a **dead-letter queue**, a side queue for inspection.' },
        { t: 'table', title: 'Who retries?', head: ['How it was called', 'Example', 'On failure'], rows: [
          ['Synchronous (caller waits)', 'A web request', 'The caller gets the error and decides'],
          ['Asynchronous', 'S3 upload event', 'Lambda retries, by default twice more'],
          ['Polling a queue', 'SQS', 'The message returns to the queue and is tried again'],
        ] },
        { t: 'quiz', q: 'A function charges a customer when it receives a queue message. Why must it be idempotent?', options: ['Queues may deliver the same message more than once', 'Lambda cannot read numbers', 'Cold starts erase the database', 'SQS only works at night'], answer: 0, why: 'A repeat delivery must not charge twice. Record a unique ID and skip ones already handled.' },
        { t: 'p', text: 'For a web **API**, put **API Gateway** (a managed front door that routes requests and can check callers) or a function URL in front. A front door usually stops waiting much sooner than the function\'s own limit.' },
        { t: 'compare', left: { title: 'Lambda fits', tone: 'good', items: ['Spiky or rare traffic', 'Reacting to events', 'Small scheduled jobs', 'Glue between services'] }, right: { title: 'Think again', tone: 'bad', items: ['Steady heavy load all day', 'Very long-running processes', 'Strict need for no cold starts without extra cost', 'Many database connections from thousands of copies (RDS Proxy helps by sharing them)'] } },
        { t: 'hand', text: 'Serverless moves the work, it does not remove it. You stop patching machines and start thinking about retries, limits and permissions.' },
        { t: 'quiz', q: 'What is a Lambda cold start?', options: ['A function failing in winter Regions', 'Extra delay while a new execution environment is prepared', 'Restarting the AWS account', 'A database being restored'], answer: 1, why: 'The first request on a new environment pays for creating it and loading the code.' },
        { t: 'h3', text: 'A message that keeps failing' },
        { t: 'diagram', kind: 'seq', title: 'Retry, then set aside', actors: ['producer', 'queue', 'function', 'dead-letter queue'], messages: [
          { from: 0, to: 1, text: 'send message' },
          { from: 1, to: 2, text: 'deliver; message is hidden' },
          { from: 2, to: 1, text: 'error', dashed: true },
          { from: 1, to: 1, text: 'visibility timeout passes: visible again' },
          { from: 1, to: 2, text: 'deliver again' },
          { from: 2, to: 1, text: 'error again', dashed: true },
          { from: 1, to: 3, text: 'receive count over the limit: move it' },
        ] },
        { t: 'h', text: 'Ship and observe like any other code' },
        { t: 'p', text: 'Uploading a zip by hand is fine once. After that, describe the function, its role and its triggers in files and deploy from a pipeline. AWS offers **SAM** (Serverless Application Model) and the **CDK** (Cloud Development Kit) for this, and Terraform works too. Publish **versions**, fixed snapshots of a function, and point an **alias** such as `live` at one. Rolling back then means moving the alias.' },
        { t: 'table', title: 'Lambda problems: symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`Task timed out`', 'Default 3 second timeout, or waiting on an unreachable network target', 'Raise the timeout; check VPC routes'],
          ['`Unable to import module`', 'Wrong handler name or libraries not in the zip', 'Match `file.function`; package dependencies'],
          ['`AccessDeniedException`', 'The execution role lacks the action', 'Add exactly that permission'],
          ['Works once, then odd data', 'State kept in a global variable between warm calls', 'Keep only reusable clients outside the handler'],
          ['Throttled', 'Concurrency limit', 'Queue in front, faster code, or a quota increase'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Run the handler logic on your laptop without AWS: copy it into a new file without the `boto3` and `table = ...` lines, replace `table.put_item` with `print`, load `test-event.json` with the `json` module and call `handler(event, None)`. A correct result prints a line containing `June report.pdf` with no `+`, and returns `{"processed": 1}`.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'How do you reduce cold start delay?', a: 'Keep the package small, initialise only what is needed, give more memory, and where latency matters use provisioned concurrency (environments kept ready, at extra cost) or SnapStart on runtimes that support it.' },
          { q: 'What is the difference between the execution role and a resource policy on a function?', a: 'The execution role says what the function may do. The resource-based policy says who may invoke the function.' },
          { q: 'How would you process thousands of uploaded images?', a: 'Upload to S3, send events to an SQS queue, let Lambda consume in batches with a concurrency limit, write results to a second bucket, and send failures to a dead-letter queue with an alarm.' },
        ] },
        { t: 'keypoints', items: [
          'Lambda runs code in response to events and bills for use.',
          'Reuse clients outside the handler.',
          'Design for retries: be idempotent and use a dead-letter queue.',
          'Know the timeout, memory and concurrency limits.',
          'Never let a function write into the bucket that triggers it.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 9
    {
      id: 'containers-ecs-eks', title: 'Containers on AWS: ECR, ECS and EKS', minutes: 21, part: 'Part 4 · Modern runtimes',
      summary: 'You can build a container image. Here is where to store it and the two main ways AWS runs it for you.',
      blocks: [
        { t: 'h', text: 'From your laptop to the cloud' },
        { t: 'p', text: 'A **container** is a running app packaged with everything it needs, isolated from its neighbours. The package is an **image**, built with a tool such as **Docker**. The Docker topic covers building them. Here the question is: who keeps fifty containers running, replaces crashed ones and spreads them over machines? That job is **orchestration**.' },
        { t: 'table', title: 'The AWS pieces', head: ['Service', 'Role'], rows: [
          ['**ECR** (Elastic Container Registry)', 'A private store for images'],
          ['**ECS** (Elastic Container Service)', 'AWS\'s own orchestrator'],
          ['**EKS** (Elastic Kubernetes Service)', 'Managed Kubernetes, the widely used open-source orchestrator'],
          ['**Fargate**', 'Runs containers without you managing any instance'],
        ] },
        { t: 'analogy', title: 'A depot and a fleet manager', text: 'ECR is the depot that stores the boxes. ECS is the fleet manager who keeps the right number of vans on the road with those boxes. Fargate means you do not own the vans at all. EKS is hiring a manager who follows an international rulebook that other companies also use.' },
        { t: 'h', text: 'Push an image to ECR' },
        { t: 'code', lang: 'bash', title: 'Build and push', code: `REGISTRY=123456789012.dkr.ecr.ap-south-1.amazonaws.com
aws ecr create-repository --repository-name shop-api
aws ecr get-login-password --region ap-south-1 |
  docker login --username AWS --password-stdin "$REGISTRY"
docker build --platform linux/amd64 -t "$REGISTRY/shop-api:1.4.0" .
docker push "$REGISTRY/shop-api:1.4.0"`,
          notes: [
            { line: 1, text: 'Your registry address: account number, then Region.' },
            { line: 2, text: 'A repository holds the versions of one image.' },
            { line: 3, text: 'A temporary password, piped straight into Docker so it never sits in a file.' },
            { line: 5, text: 'Build for the processor you will run on. This matters on ARM laptops such as recent Macs.' },
            { line: 6, text: 'Use a version tag, not just "latest", so you know what is running and can go back.' },
          ] },
        { t: 'h', text: 'ECS: four words' },
        { t: 'diagram', kind: 'tree', title: 'How ECS is organised', root: { label: 'cluster', sub: 'a place to run things', tone: 'amber', children: [
          { label: 'service', sub: 'keep 3 copies running', tone: 'green', children: [
            { label: 'task', sub: 'one running copy' },
            { label: 'task' },
            { label: 'task' },
          ] },
        ] } },
        { t: 'p', text: 'A **task definition** is the recipe: which image, how much processor and memory, which ports and settings. A **task** is a running copy of that recipe. A **service** keeps the wanted number of tasks alive and connects them to a load balancer. A **cluster** is the grouping they run in.' },
        { t: 'code', lang: 'json', title: 'taskdef.json', code: `{
  "family": "shop-api",
  "requiresCompatibilities": ["FARGATE"],
  "networkMode": "awsvpc",
  "cpu": "256",
  "memory": "512",
  "executionRoleArn": "arn:aws:iam::123456789012:role/ecsTaskExecutionRole",
  "taskRoleArn": "arn:aws:iam::123456789012:role/shop-api",
  "containerDefinitions": [
    {
      "name": "api",
      "image": "123456789012.dkr.ecr.ap-south-1.amazonaws.com/shop-api:1.4.0",
      "portMappings": [{ "containerPort": 3000 }],
      "secrets": [{ "name": "DB_PASSWORD", "valueFrom": "arn:aws:secretsmanager:ap-south-1:123456789012:secret:shop-db-AbCdEf" }],
      "logConfiguration": {
        "logDriver": "awslogs",
        "options": {
          "awslogs-group": "/ecs/shop-api",
          "awslogs-region": "ap-south-1",
          "awslogs-stream-prefix": "api"
        }
      }
    }
  ]
}`,
          notes: [
            { line: 4, text: 'Each task gets its own network address and security group.' },
            { line: 5, text: '256 units is a quarter of a virtual CPU. Memory is in MB.' },
            { line: 7, text: 'Used by ECS itself: pull the image, fetch the secret, write logs.' },
            { line: 8, text: 'Used by your code: permissions for S3, DynamoDB and so on.' },
            { line: 14, text: 'The secret is injected at start, not written into the file or image.' },
            { line: 15, text: 'Send the container output to CloudWatch Logs. Create the log group first.' },
          ] },
        { t: 'hand', text: 'Two roles, two jobs. "Cannot pull image" points to the execution role. "Access denied" from your own code points to the task role.' },
        { t: 'quiz', q: 'Your code inside an ECS task gets "access denied" when reading from S3. Which role do you check?', options: ['The task execution role', 'The root user', 'The task role', 'The load balancer role'], answer: 2, why: 'The task role grants permissions to the application. The execution role is for ECS to start the task.' },
        { t: 'code', lang: 'bash', title: 'Register, run, update', code: `aws ecs create-cluster --cluster-name shop
aws ecs register-task-definition --cli-input-json file://taskdef.json
aws ecs create-service --cluster shop --service-name api \\
  --task-definition shop-api --desired-count 2 --launch-type FARGATE \\
  --network-configuration "awsvpcConfiguration={subnets=[$PRIVATE_A,$PRIVATE_B],securityGroups=[$APP_SG]}"
aws ecs update-service --cluster shop --service api --task-definition shop-api
aws ecs wait services-stable --cluster shop --services api`,
          notes: [
            { line: 2, text: 'Each registration creates a new numbered revision.' },
            { line: 4, text: 'Two copies on Fargate. Add --load-balancers to put an ALB in front.' },
            { line: 5, text: 'Private subnets need a route (NAT or endpoints) to reach ECR and logs.' },
            { line: 6, text: 'Roll out the newest revision: new tasks start before old ones stop.' },
            { line: 7, text: 'Block until the rollout settles. Useful in an automated pipeline.' },
          ] },
        { t: 'p', text: 'For a simple web app, **ECS Express Mode** creates the service, load balancer and scaling from a few inputs. You may read about **App Runner** in older tutorials; it has been closed to new customers since April 2026.' },
        { t: 'h3', text: 'What happens when a task starts' },
        { t: 'diagram', kind: 'seq', title: 'Starting one Fargate task', actors: ['ECS', 'ECR', 'Secrets Manager', 'task', 'ALB'], messages: [
          { from: 0, to: 1, text: 'pull image (execution role)' },
          { from: 0, to: 2, text: 'fetch secret (execution role)' },
          { from: 0, to: 3, text: 'start the container with its own network address' },
          { from: 3, to: 3, text: 'app starts on port 3000' },
          { from: 0, to: 4, text: 'register the address as a target' },
          { from: 4, to: 3, text: 'health check' },
          { from: 3, to: 4, text: '200: traffic begins', dashed: true },
        ] },
        { t: 'table', title: 'Where each setting lives', head: ['Question', 'Answered in'], rows: [
          ['Which image and how big?', 'Task definition'],
          ['How many copies?', 'Service'],
          ['Which subnets and firewall?', 'Service network configuration'],
          ['Which public entry point?', 'The load balancer attached to the service'],
        ] },
        { t: 'h3', text: 'Walkthrough: release 1.5.0' },
        { t: 'steps', items: [
          { title: 'Push', text: 'Build and push `shop-api:1.5.0`.' },
          { title: 'Register', text: 'Change the image line and register: ECS creates the next revision, say `shop-api:8`.' },
          { title: 'Update', text: '`update-service` points the service at it.' },
          { title: 'Overlap', text: 'New tasks start and pass health checks while old ones still serve.' },
          { title: 'Drain', text: 'Old tasks stop receiving requests, finish and exit.' },
          { title: 'Roll back if needed', text: '`update-service --task-definition shop-api:7`.' },
        ] },
        { t: 'diagram', kind: 'cells', title: 'Tasks during the rollout (desired 2)', rows: [
          { label: 'before', cells: ['v1.4', 'v1.4'] },
          { label: 'starting', cells: ['v1.4', 'v1.4', 'v1.5', 'v1.5'], highlight: [2, 3] },
          { label: 'after', cells: ['v1.5', 'v1.5'], highlight: [0, 1] },
        ] },
        { t: 'h', text: 'Fargate or your own instances? ECS or EKS?' },
        { t: 'table', title: 'Choosing', head: ['Option', 'You manage', 'Pick it when'], rows: [
          ['ECS on Fargate', 'Task definitions', 'You want the least operations. A good first choice'],
          ['ECS on EC2', 'Tasks and the instances', 'You need special hardware or tighter cost control'],
          ['EKS', 'Kubernetes objects, versions, add-ons', 'Your team knows Kubernetes or wants portability'],
        ] },
        { t: 'p', text: 'In **Kubernetes**, the smallest unit is a **pod** (one or more containers), a **deployment** keeps copies running and a **node** is a machine. EKS runs the **control plane**, the brain, for you. With **EKS Auto Mode** AWS also looks after the nodes. Clusters carry their own hourly charge and need regular version upgrades, so do not leave a practice one running.' },
        { t: 'hand', text: 'Do not pick Kubernetes to look serious. A two-person team with three services is usually happier with ECS.' },
        { t: 'quiz', q: 'What does an ECS service do that a single task does not?', options: ['Keeps the desired number of tasks running and replaces failed ones', 'Stores images', 'Compiles the source code', 'Manages DNS for the account'], answer: 0, why: 'A task is one run. A service maintains a count and handles rollouts and load balancer registration.' },
        { t: 'h3', text: 'Let ECS roll back for you' },
        { t: 'p', text: 'If a new revision keeps failing, ECS can stop the rollout and return to the last good one. This is the **deployment circuit breaker**. Without it, ECS keeps trying to start broken tasks.' },
        { t: 'code', lang: 'bash', title: 'Switch it on', code: `aws ecs update-service --cluster shop --service api \\
  --deployment-configuration "deploymentCircuitBreaker={enable=true,rollback=true}"`, notes: [{ line: 2, text: 'enable stops a failing rollout; rollback returns to the last revision that reached a steady state.' }] },
        { t: 'diagram', kind: 'flow', title: 'A bad release with the breaker on', steps: [
          { label: 'new revision', sub: 'tasks start', tone: 'violet' },
          { label: 'tasks fail', sub: 'again and again', tone: 'cyan' },
          { label: 'threshold reached', sub: 'rollout marked failed', tone: 'amber' },
          { label: 'previous revision restored', sub: 'old tasks serve', tone: 'green' },
        ] },
        { t: 'h', text: 'When a task will not stay up' },
        { t: 'p', text: 'A service that keeps starting and stopping tasks is the most common first-week problem. Read the **stopped reason** on a dead task, then the service events, then the container logs.' },
        { t: 'table', title: 'Stopped tasks', head: ['What you see', 'Likely cause'], rows: [
          ['Cannot pull container image', 'Wrong image name or tag, execution role permission, or no network route to ECR'],
          ['Exec format error', 'Image built for ARM but run on x86, or the reverse'],
          ['Out of memory', 'The container passed its memory limit'],
          ['Failed load balancer health checks', 'Wrong port or path, app slow to start, security group blocking the balancer'],
          ['Essential container exited', 'The app itself crashed: read its logs'],
        ] },
        { t: 'h3', text: 'Scaling tasks' },
        { t: 'p', text: 'An ECS service can scale its task count with the same target tracking idea as an Auto Scaling group, for example holding average processor use near a chosen value or following requests per target on the load balancer. On Fargate that is all there is to scale. On EC2 you must also make sure there are enough instances to place the tasks on.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'On paper, write the task definition choices for a worker that reads a queue: does it need a port mapping, a load balancer, or a task role? A correct answer: no port and no load balancer, a service with a desired count that scales on queue length, a task role allowing it to receive and delete messages on that one queue, and logs sent to CloudWatch.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What is Fargate?', a: 'A serverless way to run containers for ECS or EKS: you state processor and memory per task or pod and AWS provides the machine, with nothing to patch.' },
          { q: 'How do you roll back a bad ECS release?', a: 'Update the service to the previous task definition revision. Enabling the deployment circuit breaker with rollback makes ECS do this automatically when new tasks fail to become healthy.' },
          { q: 'Container versus Lambda?', a: 'Containers suit long-running services, steady load and any runtime. Lambda suits short event-driven work with spiky traffic. Both can use images.' },
        ] },
        { t: 'keypoints', items: [
          'ECR stores images; ECS or EKS runs them.',
          'Task definition, task, service, cluster.',
          'Execution role starts the task; task role serves your code.',
          'Fargate removes server management.',
          'Choose EKS when you actually need Kubernetes.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 10
    {
      id: 'cloudwatch-monitoring', title: 'Monitoring with CloudWatch', minutes: 20, part: 'Part 5 · Operate',
      summary: 'Know your system is broken before your users tell you: metrics, logs, alarms and an audit trail.',
      blocks: [
        { t: 'h', text: 'You cannot SSH into a feeling' },
        { t: 'p', text: '"The site feels slow" is not something you can fix. Monitoring turns it into numbers and records. **Amazon CloudWatch** is the main AWS service for this.' },
        { t: 'table', title: 'Four ideas', head: ['Thing', 'What it is', 'Question it answers'], rows: [
          ['**Metric**', 'A number measured over time', 'How much, how often?'],
          ['**Log**', 'Text lines a program wrote', 'What exactly happened?'],
          ['**Alarm**', 'A rule watching a metric', 'Should somebody act now?'],
          ['**Dashboard**', 'A page of graphs', 'How is everything right now?'],
        ] },
        { t: 'diagram', kind: 'flow', title: 'From symptom to a human', direction: 'row', steps: [
          { label: 'Resource', sub: 'emits metrics', tone: 'gray' },
          { label: 'CloudWatch', sub: 'stores and compares', tone: 'amber' },
          { label: 'Alarm', sub: 'threshold crossed', tone: 'red' },
          { label: 'SNS topic', sub: 'fans out messages', tone: 'amber' },
          { label: 'You', sub: 'email, chat, phone', tone: 'green' },
        ] },
        { t: 'analogy', title: 'A ward in a hospital', text: 'Metrics are the monitors beside each bed, drawing lines all day. Logs are the nurse notes. Alarms are the beeps that fetch a human. CloudTrail is the visitor register at the door: who came in, when and what they signed for.' },
        { t: 'h3', text: 'How a metric is stored' },
        { t: 'p', text: 'A metric is identified by a **namespace**, a **name** and **dimensions**. Each measurement is a data point with a time. When you ask for it, you choose a **period** (the bucket width) and a **statistic** (how to summarise each bucket).' },
        { t: 'table', title: 'One minute of response times: 0.1, 0.1, 0.2, 0.2, 3.4 seconds', head: ['Statistic', 'Value', 'Tells you'], rows: [
          ['Average', '0.8', 'Looks mildly slow, hides the shape'],
          ['p50 (median)', '0.2', 'The typical request is fine'],
          ['Maximum', '3.4', 'One request was very slow'],
          ['SampleCount', '5', 'How much traffic there was'],
        ] },
        { t: 'h', text: 'Metrics you get, and ones you do not' },
        { t: 'p', text: 'Many services publish metrics automatically. For EC2 you get processor use, network and disk activity, and status checks, every five minutes by default (one minute with detailed monitoring, at extra cost). You do **not** get memory use or how full the disk is, because AWS cannot see inside your operating system. Install the **CloudWatch agent**, a small program on the instance, to send those.' },
        { t: 'table', title: 'Worth watching first', head: ['Layer', 'Metric', 'Why'], rows: [
          ['Load balancer', '`HTTPCode_Target_5XX_Count`', 'Your app is returning errors'],
          ['Load balancer', '`TargetResponseTime`', 'Users are waiting'],
          ['Load balancer', '`UnHealthyHostCount`', 'Capacity is disappearing'],
          ['EC2', '`CPUUtilization`, `StatusCheckFailed`', 'Overload or a sick machine'],
          ['RDS', '`FreeStorageSpace`, `DatabaseConnections`', 'The two classic database outages'],
          ['SQS', '`ApproximateAgeOfOldestMessage`', 'Workers are falling behind'],
          ['Lambda', '`Errors`, `Throttles`', 'Failures and refused calls'],
        ] },
        { t: 'hand', text: 'Start from what a user feels: errors and slowness. High CPU with happy users is only a busy machine.' },
        { t: 'h', text: 'Create an alarm' },
        { t: 'p', text: '**SNS** (Simple Notification Service) delivers a message to everyone subscribed to a **topic**. Alarms publish to a topic, and the topic reaches people.' },
        { t: 'code', lang: 'bash', title: 'Email me when errors spike', code: `TOPIC=$(aws sns create-topic --name ops-alerts --query TopicArn --output text)
aws sns subscribe --topic-arn "$TOPIC" --protocol email \\
  --notification-endpoint oncall@example.com

aws cloudwatch put-metric-alarm --alarm-name shop-5xx \\
  --namespace AWS/ApplicationELB --metric-name HTTPCode_Target_5XX_Count \\
  --dimensions Name=LoadBalancer,Value=app/shop-alb/50dc6c495c0c9188 \\
  --statistic Sum --period 60 \\
  --evaluation-periods 5 --datapoints-to-alarm 3 \\
  --threshold 10 --comparison-operator GreaterThanThreshold \\
  --treat-missing-data notBreaching \\
  --alarm-actions "$TOPIC"`,
          notes: [
            { line: 3, text: 'The recipient must click the confirmation link in the email, or nothing arrives.' },
            { line: 6, text: 'A namespace groups the metrics of one service.' },
            { line: 7, text: 'A dimension picks which resource. Take the value from your load balancer ARN.' },
            { line: 9, text: '3 bad minutes out of the last 5. This ignores single blips.' },
            { line: 11, text: 'No errors means no data points, which here is good news.' },
          ] },
        { t: 'diagram', kind: 'graph', title: 'The three alarm states', nodes: [
          { id: 'ok', label: 'OK', x: 15, y: 30, tone: 'green' },
          { id: 'al', label: 'ALARM', x: 80, y: 30, tone: 'red' },
          { id: 'in', label: 'INSUFFICIENT_DATA', x: 48, y: 85, tone: 'gray' },
        ], edges: [
          { from: 'ok', to: 'al', label: 'breach', directed: true },
          { from: 'al', to: 'ok', label: 'recovers', directed: true },
          { from: 'in', to: 'ok', label: 'data arrives', directed: true },
        ] },
        { t: 'quiz', q: 'Which of these does EC2 NOT report to CloudWatch without an agent?', options: ['CPU utilisation', 'Network traffic', 'Status check results', 'Memory utilisation'], answer: 3, why: 'Memory is only visible from inside the operating system, so the CloudWatch agent must send it.' },
        { t: 'h3', text: 'Walkthrough: will this alarm fire?' },
        { t: 'p', text: 'The alarm above needs 3 of the last 5 one-minute sums to be **greater than** 10.' },
        { t: 'diagram', kind: 'cells', title: 'Errors per minute', rows: [
          { label: 'minute', cells: ['1', '2', '3', '4', '5'] },
          { label: 'errors', cells: ['2', '40', '3', '15', '12'], highlight: [1, 3, 4] },
          { label: 'over 10?', cells: ['no', 'yes', 'no', 'yes', 'yes'], highlight: [1, 3, 4] },
        ] },
        { t: 'p', text: 'Three of the five breach, so the state becomes ALARM and SNS sends the email. With only the single spike in minute 2 it would have stayed OK.' },
        { t: 'diagram', kind: 'tree', title: 'How logs are organised', root: { label: 'log group /ecs/shop-api', sub: 'retention is set here', children: [{ label: 'stream api/api/task-1', sub: 'one running copy' }, { label: 'stream api/api/task-2' }] } },
        { t: 'h', text: 'Logs' },
        { t: 'p', text: 'CloudWatch Logs organises lines into **log groups** (one per application) containing **log streams** (one per source, such as one task). By default a group keeps logs forever, and you pay for storage forever. Set a retention period.' },
        { t: 'code', lang: 'bash', title: 'Retention and live tail', code: `aws logs put-retention-policy --log-group-name /ecs/shop-api \\
  --retention-in-days 30
aws logs tail /ecs/shop-api --follow --since 10m
aws logs tail /ecs/shop-api --since 1h --filter-pattern ERROR`,
          notes: [
            { line: 2, text: 'Delete lines older than 30 days automatically.' },
            { line: 3, text: 'Like following a file, but for all streams of the group.' },
            { line: 4, text: 'Only lines containing ERROR.' },
          ] },
        { t: 'p', text: '**Logs Insights** is a query language over those logs. If your app writes one JSON object per line (**structured logging**), you can filter and group by field.' },
        { t: 'code', lang: 'text', title: 'Logs Insights: slowest routes', code: `fields @timestamp, route, status, durationMs
| filter status >= 500 or durationMs > 1000
| stats count(*) as requests, avg(durationMs) as avgMs by route
| sort requests desc
| limit 20`,
          notes: [
            { line: 1, text: '@timestamp is built in; the others come from your JSON log lines.' },
            { line: 2, text: 'Keep failed or slow requests.' },
            { line: 3, text: 'Group them by route and summarise.' },
          ] },
        { t: 'hand', text: 'Put a request ID in every log line. When a user reports one failure, you can follow that single request through the whole system.' },
        { t: 'callout', kind: 'mistake', title: 'Logging secrets', text: 'Passwords, tokens and card numbers must never be printed. Logs are copied widely and read by many people.' },
        { t: 'h', text: 'CloudTrail: who did what' },
        { t: 'p', text: 'CloudWatch watches how things behave. **AWS CloudTrail** records the API calls made in your account: who, what, when and from where. Recent management events are visible in Event history for 90 days. Create a **trail** to keep them longer in S3.' },
        { t: 'code', lang: 'bash', title: 'Who stopped that server?', code: `aws cloudtrail lookup-events \\
  --lookup-attributes AttributeKey=EventName,AttributeValue=StopInstances \\
  --max-results 5 \\
  --query "Events[].[EventTime,Username]" --output table`,
          notes: [
            { line: 2, text: 'Search by the name of the API action.' },
            { line: 4, text: 'Show only the time and the identity. Run it in the Region where it happened.' },
          ] },
        { t: 'quiz', q: 'A security group was changed last night and you want to know who did it. Which service do you open?', options: ['CloudWatch metrics', 'CloudTrail', 'Route 53', 'S3 lifecycle rules'], answer: 1, why: 'CloudTrail is the audit log of API calls, including the identity that made each one.' },
        { t: 'h', text: 'Tell the whole story' },
        { t: 'p', text: 'Metrics show that something is wrong and logs show what one component said. When a request crosses several services, you also want to see where the time went. That is **tracing**: each request carries an ID, and every step records its duration. AWS offers this through **X-Ray** and CloudWatch Application Signals, and **OpenTelemetry** is the open standard for producing the data.' },
        { t: 'p', text: 'Also check your system from the outside. A **synthetic check** is a robot visitor that loads a page or calls an API on a schedule. It notices an expired certificate or a broken DNS record even when every server metric looks healthy and no real user is online yet.' },
        { t: 'steps', items: [
          { title: 'Read the alarm', text: 'What breached, since when, and which resource?' },
          { title: 'Look for change', text: 'A deployment, a settings edit in CloudTrail, or a traffic jump.' },
          { title: 'Narrow with metrics', text: 'Which layer first turned bad: balancer, app or database?' },
          { title: 'Confirm with logs', text: 'Find the actual error message for that time window.' },
          { title: 'Fix and follow up', text: 'Restore service, then add the alarm or test that would have caught it earlier.' },
        ] },
        { t: 'h3', text: 'A log line worth querying' },
        { t: 'code', lang: 'js', title: 'One JSON object per request', code: `const entry = {
  level: 'error', requestId: 'req-81f2', route: '/checkout',
  status: 502, durationMs: 3012,
};
console.log(JSON.stringify(entry));`, output: '{"level":"error","requestId":"req-81f2","route":"/checkout","status":502,"durationMs":3012}', notes: [
          { line: 2, text: 'The same names the query uses: route, status, durationMs.' },
          { line: 5, text: 'Standard output is what the log driver collects.' },
        ] },
        { t: 'table', title: 'Monitoring problems', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['Alarm stays `INSUFFICIENT_DATA`', 'Wrong dimension value or no data yet', 'Compare with the metric in the console'],
          ['No email arrives', 'Subscription not confirmed', 'Click the link, or subscribe again'],
          ['No logs from a container', 'Log group missing or role lacks permission', 'Create it; check the execution role'],
          ['Everyone ignores alerts', 'Too many that need no action', 'Delete or retune them'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write alarm settings, in words, for "the database disk is nearly full". A correct answer: namespace `AWS/RDS`, metric `FreeStorageSpace`, dimension the database identifier, statistic Minimum over 5 minutes, comparison **less than** a byte value such as 5 GB written as `5000000000`, action the `ops-alerts` topic.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'CloudWatch versus CloudTrail?', a: 'CloudWatch monitors performance and behaviour with metrics, logs and alarms. CloudTrail audits account activity by recording API calls.' },
          { q: 'How do you avoid alert fatigue?', a: 'Alarm on symptoms users feel, require several breaching periods, send only actionable alarms to people, route the rest to dashboards, and review noisy alarms regularly.' },
          { q: 'What would you put on a first dashboard?', a: 'Request count, error rate, response time and saturation (how full things are: CPU, memory, connections, queue age), plus markers for deployments.' },
        ] },
        { t: 'keypoints', items: [
          'Metrics say how much; logs say what happened; alarms say act.',
          'Memory and disk space on EC2 need the CloudWatch agent.',
          'Alarm on user-visible symptoms and send through SNS.',
          'Set log retention.',
          'CloudTrail answers who did what.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 11
    {
      id: 'cost-and-security', title: 'Keeping the bill and the risk low', minutes: 20, part: 'Part 5 · Operate',
      summary: 'Where money quietly leaks, a layered security checklist, and what to do when a key escapes.',
      blocks: [
        { t: 'h', text: 'What you are actually paying for' },
        { t: 'p', text: 'Cloud bills are made of a few kinds of meter: time something exists, the amount stored, the number of requests and the data moved. Data coming into AWS is generally not charged, while data going out to the internet or between zones and Regions often is. Prices vary by Region and change, so use the official pricing pages and the **AWS Pricing Calculator** for real numbers.' },
        { t: 'table', title: 'Quiet leaks', head: ['Leftover', 'Why it still bills', 'Fix'], rows: [
          ['Stopped instance', 'Its disks remain', 'Terminate if not needed'],
          ['Unattached EBS volume', 'Storage is allocated', 'Snapshot, then delete'],
          ['Old snapshots', 'Storage piles up', 'Set a retention rule'],
          ['NAT gateway', 'Charged per hour and per amount of data', 'Delete in test setups'],
          ['Public IPv4 addresses', 'Charged in use or idle', 'Release those you do not need'],
          ['Load balancer with no targets', 'Charged for existing', 'Delete it'],
          ['Logs without retention', 'Stored forever', 'Set a period'],
          ['Practice EKS cluster or database', 'Runs all night', 'Delete after the exercise'],
        ] },
        { t: 'code', lang: 'bash', title: 'Hunt for leftovers', code: `aws ec2 describe-volumes --filters Name=status,Values=available \\
  --query "Volumes[].[VolumeId,Size,CreateTime]" --output table
aws ec2 describe-addresses \\
  --query "Addresses[?AssociationId==null].PublicIp" --output text
aws ec2 describe-nat-gateways \\
  --query "NatGateways[?State=='available'].NatGatewayId" --output text
aws resourcegroupstaggingapi get-resources --tag-filters Key=project,Values=shop \\
  --query "ResourceTagMappingList[].ResourceARN"`,
          notes: [
            { line: 1, text: 'available means not attached to any instance.' },
            { line: 4, text: 'Reserved public addresses that nothing is using.' },
            { line: 6, text: 'NAT gateways currently running.' },
            { line: 7, text: 'Everything tagged for one project. These commands check one Region at a time.' },
          ] },
        { t: 'hand', text: 'Tag everything with an owner and a project from day one. An untagged resource is one nobody dares to delete.' },
        { t: 'analogy', title: 'A rented flat', text: 'Cost leaks are lights and taps left on in rooms you no longer visit. Security layers are the building gate, the flat door, the locked drawer and the smoke alarm. You do not skip the drawer lock because the gate exists.' },
        { t: 'h3', text: 'Walkthrough: estimate before you build' },
        { t: 'p', text: 'Cost is quantity times rate. The rates below are **made up to show the method**. Look up real ones for your Region.' },
        { t: 'table', title: 'A small test setup left running for a month', head: ['Item', 'Quantity', 'Example rate', 'Monthly'], rows: [
          ['One small instance', '730 hours', '0.01 per hour', '7.30'],
          ['NAT gateway', '730 hours', '0.05 per hour', '36.50'],
          ['Load balancer', '730 hours', '0.025 per hour', '18.25'],
          ['50 GB disk', '50 GB-months', '0.10', '5.00'],
          ['Total', '', '', '67.05'],
        ] },
        { t: 'p', text: 'Notice the surprise: the "small server" is the smallest line. The parts you did not think of as machines cost the most, and deleting them after practice is what saves money.' },
        { t: 'h', text: 'The habit of cost control' },
        { t: 'steps', items: [
          { title: 'See', text: 'Open **Cost Explorer**, which graphs spending, and group by service and by tag.' },
          { title: 'Be told', text: 'Budgets for thresholds, and **Cost Anomaly Detection** for unusual jumps.' },
          { title: 'Remove', text: 'Delete idle things and switch off test systems outside working hours.' },
          { title: 'Resize', text: 'Shrink what is mostly idle. **Compute Optimizer** suggests sizes from real usage.' },
          { title: 'Commit last', text: 'Only after the above, consider Savings Plans for the steady part.' },
        ] },
        { t: 'quiz', q: 'Which should you do first to lower the cost of a steady but oversized workload?', options: ['Buy a three-year commitment for the current size', 'Move it to another account', 'Turn off monitoring', 'Right-size it, then consider a commitment'], answer: 3, why: 'Committing first locks in the waste. Fix the size, then discount what remains.' },
        { t: 'h3', text: 'Which way is the data going?' },
        { t: 'table', title: 'Data transfer, cheapest to costliest in general', head: ['Path', 'Typical charge', 'Design habit'], rows: [
          ['Into AWS from the internet', 'Usually free', '-'],
          ['Within one zone over private addresses', 'Usually free', 'Use private addresses, not public ones'],
          ['Between zones', 'Charged', 'Accept it for availability, avoid chatty loops'],
          ['Between Regions', 'Charged, often more', 'Copy only what you must'],
          ['Out to the internet', 'Charged, often the largest', 'Compress, cache with CloudFront'],
        ] },
        { t: 'h', text: 'Security in layers' },
        { t: 'p', text: 'No single control is perfect, so stack several. If one fails, the next one limits the damage.' },
        { t: 'diagram', kind: 'layers', title: 'Defence in depth', layers: [
          { label: 'Identity', sub: 'MFA, roles, least privilege', tone: 'amber' },
          { label: 'Edge', sub: 'HTTPS, WAF to filter bad web requests', tone: 'amber' },
          { label: 'Network', sub: 'private subnets, tight security groups', tone: 'green' },
          { label: 'Compute', sub: 'patched images, no open admin ports', tone: 'green' },
          { label: 'Data', sub: 'encryption, backups, no public buckets', tone: 'green' },
          { label: 'Detection', sub: 'CloudTrail, GuardDuty, alarms', tone: 'gray' },
        ] },
        { t: 'table', title: 'Services with a security job', head: ['Service', 'Job'], rows: [
          ['**KMS** (Key Management Service)', 'Holds encryption keys and records their use'],
          ['**Secrets Manager**', 'Stores and rotates passwords'],
          ['**WAF** (Web Application Firewall)', 'Blocks common web attacks'],
          ['**GuardDuty**', 'Watches activity for signs of a threat'],
          ['**Security Hub**', 'Gathers findings and checks your setup against good practice'],
          ['**IAM Access Analyzer**', 'Shows what is shared outside your account'],
        ] },
        { t: 'p', text: 'Some of these cost money once enabled. Read the pricing page before switching them on in a learning account.' },
        { t: 'diagram', kind: 'seq', title: 'How encryption with KMS works', caption: 'The master key never leaves KMS. This is why reading an object can fail on KMS permission even when S3 allows it.', actors: ['S3', 'KMS', 'disk'], messages: [
          { from: 0, to: 1, text: 'give me a data key' },
          { from: 1, to: 0, text: 'key in plain form and wrapped form', dashed: true },
          { from: 0, to: 2, text: 'store the object encrypted, with the wrapped key' },
          { from: 0, to: 1, text: 'later: unwrap this key (permission checked, use recorded)' },
          { from: 1, to: 0, text: 'plain key, used and then discarded', dashed: true },
        ] },
        { t: 'table', title: 'At rest and in transit', head: ['', 'At rest', 'In transit'], rows: [
          ['Protects', 'Stored data: disks, objects, backups', 'Data moving across a network'],
          ['Tool', 'KMS keys', 'TLS (HTTPS)'],
          ['Does not protect against', 'Someone with valid permission to read', 'Someone who controls either end'],
        ] },
        { t: 'h', text: 'When an access key leaks' },
        { t: 'p', text: 'Say a key was pushed to a public repository. Assume it was copied. Removing the file is not enough, because the history keeps it and scanners are fast.' },
        { t: 'code', lang: 'bash', title: 'First moves', code: `aws iam update-access-key --user-name ci-deploy \\
  --access-key-id AKIAIOSFODNN7EXAMPLE --status Inactive
aws cloudtrail lookup-events \\
  --lookup-attributes AttributeKey=AccessKeyId,AttributeValue=AKIAIOSFODNN7EXAMPLE
aws iam list-users
aws iam list-access-keys --user-name ci-deploy`,
          notes: [
            { line: 2, text: 'Disable it at once. Deactivating is instant to undo if you picked the wrong key.' },
            { line: 4, text: 'What did this key do? Repeat in every Region.' },
            { line: 5, text: 'Look for users the intruder created.' },
            { line: 6, text: 'And extra keys. Then delete unknown resources, replace the key with a role, and contact AWS Support.' },
          ] },
        { t: 'hand', text: 'Attackers love Regions you never look at. After a leak, check all of them, not just your home one.' },
        { t: 'h', text: 'Make it repeatable' },
        { t: 'p', text: 'Clicking in the console is fine for learning. For real systems, describe resources in files, called **infrastructure as code** (Terraform and AWS CloudFormation are the common tools). Reviews catch an open port before it exists, and deleting a whole test setup becomes one command.' },
        { t: 'quiz', q: 'You discover an access key was published online. What is the first thing to do?', options: ['Delete the repository and wait', 'Change your console theme', 'Deactivate the key', 'Create a second key and keep both'], answer: 2, why: 'Stop the credential from working first, then investigate and clean up.' },
        { t: 'h', text: 'A checklist you can run monthly' },
        { t: 'table', title: 'Ten-minute review', head: ['Question', 'Where to look'], rows: [
          ['Did spending change?', 'Cost Explorer, last 30 days by service'],
          ['Does every person still need access?', 'IAM and Identity Center: remove leavers'],
          ['Any old access keys?', 'IAM credential report, a downloadable list of users and key ages'],
          ['Anything open to the world?', 'Security groups with `0.0.0.0/0` on ports other than web'],
          ['Anything shared outside the account?', 'IAM Access Analyzer findings'],
          ['Do backups restore?', 'Restore one into a test resource'],
        ] },
        { t: 'h3', text: 'Guardrails for teams' },
        { t: 'p', text: 'With more than a few people, rules that depend on memory fail. **AWS Organizations** groups many accounts under one bill, so production, testing and experiments stay apart. A **service control policy** (SCP) sets the outer limit of what any identity in those accounts can do, for instance blocking Regions you never use or stopping anyone from switching CloudTrail off. It grants nothing by itself. It only narrows.' },
        { t: 'table', title: 'Cost and security surprises', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['Bill continues after deleting a server', 'Disks, snapshots, addresses or a gateway remain', 'Run the leftover commands in every Region used'],
          ['A resource comes back after deletion', 'An Auto Scaling group or service recreates it', 'Delete the group or set the count to 0'],
          ['Large data transfer charge', 'Traffic leaving AWS or crossing zones', 'CloudFront, same-zone design, gateway endpoints'],
          ['Unknown instances appear', 'Leaked credentials', 'Disable keys, check all Regions, contact Support'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'List everything a small web app of yours would create, then mark each as "billed while idle" or "billed per use". A correct list puts instances, disks, load balancers, NAT gateways, databases and public IPv4 addresses in the first group, and Lambda requests and S3 requests in the second (S3 storage itself bills while it exists).' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'Your AWS bill doubled this month. How do you investigate?', a: 'Cost Explorer grouped by service, then usage type, Region and tag, comparing with last month. Look for new resources, data transfer, NAT gateway traffic and log volume, check CloudTrail for who created them, then add a budget or anomaly alert.' },
          { q: 'What is encryption at rest versus in transit?', a: 'At rest protects stored data (disks, S3, databases), usually with KMS keys. In transit protects data moving over the network, using TLS, the technology behind HTTPS.' },
          { q: 'How do you give another AWS account access safely?', a: 'Create a role that trusts that account, limit its permissions, add conditions where useful, and let them assume it for temporary credentials. Do not share keys.' },
        ] },
        { t: 'keypoints', items: [
          'You pay for existence, storage, requests and data movement.',
          'Hunt idle disks, addresses, NAT gateways and clusters.',
          'Tag resources and delete after practice.',
          'Layer security from identity down to detection.',
          'A leaked key is disabled first, then investigated.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 12
    {
      id: 'azure-gcp-mapping', title: 'The same ideas on Azure and Google Cloud', minutes: 18, part: 'Part 6 · Wider view and interview',
      summary: 'Learn one cloud well and the others become a translation exercise, with a few real differences.',
      blocks: [
        { t: 'h', text: 'Same shapes, different labels' },
        { t: 'p', text: 'The three large providers all rent virtual machines, object storage, networks, databases and functions. If a job advert says **Azure** (Microsoft) or **GCP** (Google Cloud Platform), your AWS knowledge still counts. This table is your translator. The matches are close, not exact.' },
        { t: 'table', title: 'Service name map', head: ['Job', 'AWS', 'Azure', 'Google Cloud'], rows: [
          ['Virtual machine', 'EC2', 'Virtual Machines', 'Compute Engine'],
          ['Scaling group', 'Auto Scaling group', 'Virtual Machine Scale Sets', 'Managed instance groups'],
          ['Object storage', 'S3', 'Blob Storage', 'Cloud Storage'],
          ['Disks', 'EBS', 'Managed Disks', 'Persistent Disk, Hyperdisk'],
          ['Shared files', 'EFS', 'Azure Files', 'Filestore'],
          ['Private network', 'VPC', 'Virtual Network', 'VPC network'],
          ['Web load balancer', 'ALB', 'Application Gateway', 'Cloud Load Balancing'],
          ['Managed SQL', 'RDS, Aurora', 'Azure SQL Database, Azure Database for PostgreSQL', 'Cloud SQL, AlloyDB'],
          ['NoSQL', 'DynamoDB', 'Cosmos DB', 'Firestore, Bigtable'],
          ['Functions', 'Lambda', 'Azure Functions', 'Cloud Run functions'],
          ['Containers without servers', 'ECS on Fargate', 'Container Apps', 'Cloud Run'],
          ['Kubernetes', 'EKS', 'AKS', 'GKE'],
          ['Image registry', 'ECR', 'Container Registry', 'Artifact Registry'],
        ] },
        { t: 'table', title: 'Operations and security', head: ['Job', 'AWS', 'Azure', 'Google Cloud'], rows: [
          ['Identity and permissions', 'IAM', 'Microsoft Entra ID and Azure RBAC', 'Cloud IAM'],
          ['Identity for programs', 'IAM role', 'Managed identity', 'Service account'],
          ['Secrets', 'Secrets Manager', 'Key Vault', 'Secret Manager'],
          ['Monitoring', 'CloudWatch', 'Azure Monitor', 'Cloud Monitoring and Logging'],
          ['Audit trail', 'CloudTrail', 'Activity log', 'Cloud Audit Logs'],
          ['Infrastructure as code', 'CloudFormation', 'Bicep', 'Infrastructure Manager (runs Terraform)'],
        ] },
        { t: 'hand', text: 'Do not memorise the whole map. Know the job each row does, and you can look up the label in seconds.' },
        { t: 'analogy', title: 'The same car in three countries', text: 'The pedals do the same jobs, but the steering wheel may be on the other side and the signs use other words. A good driver adapts in a day. The danger is assuming a rule is the same when it only looks the same.' },
        { t: 'diagram', kind: 'layers', title: 'The same app on any of the three', layers: [
          { label: 'Entry', sub: 'load balancer', tone: 'violet' },
          { label: 'Compute', sub: 'containers or virtual machines', tone: 'cyan' },
          { label: 'Data', sub: 'managed SQL plus object storage', tone: 'amber' },
          { label: 'Network', sub: 'private network and firewall rules', tone: 'green' },
          { label: 'Identity and monitoring', sub: 'around every layer', tone: 'gray' },
        ] },
        { t: 'table', title: 'Messaging and edge', head: ['Job', 'AWS', 'Azure', 'Google Cloud'], rows: [
          ['Work queue', 'SQS', 'Service Bus, Queue Storage', 'Pub/Sub, Cloud Tasks'],
          ['Publish to many', 'SNS, EventBridge', 'Service Bus topics, Event Grid', 'Pub/Sub, Eventarc'],
          ['DNS', 'Route 53', 'Azure DNS', 'Cloud DNS'],
          ['CDN', 'CloudFront', 'Front Door', 'Cloud CDN'],
          ['Managed Redis-style cache', 'ElastiCache', 'Azure Managed Redis', 'Memorystore'],
          ['Per-resource firewall', 'Security group', 'Network security group', 'VPC firewall rules'],
        ] },
        { t: 'h', text: 'Differences that actually bite' },
        { t: 'p', text: 'The biggest surprise is how things are grouped and billed. AWS separates environments by **account**. Azure has **subscriptions** holding **resource groups** (folders of related resources). Google Cloud uses **projects**.' },
        { t: 'diagram', kind: 'tree', title: 'Where a server sits', root: { label: 'Your company', tone: 'gray', children: [
          { label: 'AWS', tone: 'amber', children: [{ label: 'Organization', children: [{ label: 'Account', children: [{ label: 'resources' }] }] }] },
          { label: 'Azure', tone: 'green', children: [{ label: 'Subscription', children: [{ label: 'Resource group', children: [{ label: 'resources' }] }] }] },
          { label: 'Google Cloud', tone: 'amber', children: [{ label: 'Organization', children: [{ label: 'Project', children: [{ label: 'resources' }] }] }] },
        ] } },
        { t: 'table', title: 'Habits to unlearn', head: ['Topic', 'AWS', 'Elsewhere'], rows: [
          ['VPC scope', 'One Region', 'A Google Cloud VPC is global, with regional subnets'],
          ['Subnet scope', 'One zone', 'In Azure and Google Cloud a subnet spans the zones of a Region'],
          ['Grouping for cleanup', 'Tags, or infrastructure code', 'Deleting an Azure resource group or Google project removes what is inside'],
        ] },
        { t: 'quiz', q: 'In which of these clouds is a VPC network a global resource with regional subnets?', options: ['Google Cloud', 'AWS', 'All three', 'None of them'], answer: 0, why: 'A Google Cloud VPC spans Regions. AWS VPCs and Azure virtual networks belong to one Region.' },
        { t: 'h', text: 'The same server three times' },
        { t: 'codetabs', tabs: [
          { label: 'AWS', lang: 'bash', code: `aws ec2 run-instances \\
  --image-id resolve:ssm:/aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64 \\
  --instance-type t3.micro \\
  --tag-specifications 'ResourceType=instance,Tags=[{Key=Name,Value=web1}]'` },
          { label: 'Azure', lang: 'bash', code: `az group create --name shop-rg --location centralindia
az vm create --resource-group shop-rg --name web1 \\
  --image Ubuntu2404 --generate-ssh-keys` },
          { label: 'Google Cloud', lang: 'bash', code: `gcloud compute instances create web1 \\
  --zone=asia-south1-a --machine-type=e2-micro \\
  --image-family=ubuntu-2404-lts-amd64 --image-project=ubuntu-os-cloud` },
        ] },
        { t: 'code', lang: 'bash', title: 'And clean up', code: `aws ec2 terminate-instances --instance-ids i-0123456789abcdef0
az group delete --name shop-rg
gcloud compute instances delete web1 --zone=asia-south1-a`,
          notes: [
            { line: 1, text: 'Delete one instance by ID.' },
            { line: 2, text: 'Removes the machine and everything created with it in the group, including its disk and network.' },
            { line: 3, text: 'Delete one machine by name and zone.' },
          ] },
        { t: 'hand', text: 'The commands look different, the questions are identical: which image, what size, where, who can reach it, and who pays.' },
        { t: 'h3', text: 'Walkthrough: translate one design' },
        { t: 'p', text: 'A colleague describes an AWS setup. Say it in the other two languages.' },
        { t: 'table', title: 'Photo upload service', head: ['AWS part', 'Azure', 'Google Cloud'], rows: [
          ['ALB', 'Application Gateway', 'Application Load Balancer'],
          ['ECS on Fargate', 'Container Apps', 'Cloud Run'],
          ['S3 bucket', 'Blob Storage container in a storage account', 'Cloud Storage bucket'],
          ['RDS PostgreSQL', 'Azure Database for PostgreSQL', 'Cloud SQL for PostgreSQL'],
          ['Task role', 'Managed identity', 'Service account'],
          ['Presigned URL', 'Shared access signature (SAS)', 'Signed URL'],
        ] },
        { t: 'code', lang: 'bash', title: 'Upload one file, three ways', code: `aws s3 cp photo.jpg s3://shop-photos/photo.jpg
az storage blob upload --account-name shopphotos --container-name photos --name photo.jpg --file photo.jpg --auth-mode login
gcloud storage cp photo.jpg gs://shop-photos/photo.jpg`, notes: [
          { line: 2, text: 'Azure has one extra level: storage account, then container, then blob. --auth-mode login uses your sign-in, which needs a data role such as Storage Blob Data Contributor.' },
          { line: 3, text: 'Very close to the AWS shape.' },
        ] },
        { t: 'h', text: 'Which one should you learn?' },
        { t: 'p', text: 'Pick the one in the job adverts where you want to work. AWS is a common default, and Azure appears often in companies already built on Microsoft products. Depth in one beats a thin layer of three. **Multi-cloud** (using several providers) is real, but it adds cost and complexity, so teams should have a clear reason.' },
        { t: 'callout', kind: 'tip', title: 'Say it well in interviews', text: '"I have worked with AWS. On Azure I would expect Blob Storage to play the role of S3, and I would check how its access model differs." That is honest and shows understanding.' },
        { t: 'quiz', q: 'What is the closest Azure equivalent of an AWS IAM role used by a virtual machine?', options: ['A resource group', 'A managed identity', 'A Blob container', 'A virtual network'], answer: 1, why: 'A managed identity gives an Azure resource credentials without storing secrets.' },
        { t: 'h', text: 'How to learn the second cloud quickly' },
        { t: 'p', text: 'Do not start from a list of services. Rebuild one small project you already understand, such as a web app with a database and file uploads. Each time you reach for an AWS idea, find its partner and read how access works there. Access control is where the clouds differ most.' },
        { t: 'steps', items: [
          { title: 'Money first', text: 'Set a budget and alerts, exactly as you did on AWS. Check what the alert does and does not stop.' },
          { title: 'Identity', text: 'Learn how people sign in and how a program gets credentials without stored secrets.' },
          { title: 'Network', text: 'Find out what a network and subnet span, and what the default firewall allows.' },
          { title: 'Compute and data', text: 'Deploy the app, connect the database, upload a file.' },
          { title: 'Observe and delete', text: 'Read the logs, make one alarm, then remove everything.' },
        ] },
        { t: 'h3', text: 'How permissions differ' },
        { t: 'p', text: 'On AWS you write policies listing actions and resources, and attach them to identities. In Azure and Google Cloud you more often **assign a role at a scope**: choose who, choose a named bundle of permissions, and choose the level (an organisation, a subscription or project, a group or one resource). Permissions flow down to everything beneath that level. Note that "role" therefore means something different: in AWS it is an identity you assume, while in the other two it is a bundle of permissions you grant.' },
        { t: 'p', text: 'This single difference causes most confusion for people moving across. When an interviewer mentions roles, say which cloud meaning you are using.' },
        { t: 'table', title: 'Traps when moving between clouds', head: ['You assume', 'But', 'Do this'], rows: [
          [
            'A new VM is closed to the internet the same way',
            'Defaults differ: for example `az vm create` can open SSH on a public IP',
            'Check the firewall rules after creating',
          ],
          ['Deleting the VM removes all of it', 'Disks, network cards and addresses may stay', 'Delete the resource group or project used for practice'],
          ['"Role" means the same', 'An identity in AWS, a permission bundle elsewhere', 'Name the cloud when you say it'],
          ['Region names match', 'Each has its own names', 'Look them up: `ap-south-1`, `centralindia`, `asia-south1`'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Without opening a console, write the Azure and Google Cloud partner for: EC2, S3, Lambda, IAM role, CloudTrail. Check yourself against the two tables. Four or five right is good; then explain in one sentence each how grouping differs: account, subscription with resource groups, project.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What is the equivalent of S3, EC2 and Lambda on Azure and Google Cloud?', a: 'Azure: Blob Storage, Virtual Machines, Azure Functions. Google Cloud: Cloud Storage, Compute Engine, Cloud Run functions.' },
          { q: 'How would you reduce lock-in to one provider?', a: 'Use containers and open standards where reasonable, keep infrastructure in code, isolate provider-specific calls behind small modules, and keep data exportable. Accept some lock-in when a managed service saves real effort.' },
          { q: 'How are environments separated on each cloud?', a: 'Commonly separate AWS accounts, Azure subscriptions or resource groups, and Google Cloud projects, so permissions, quotas and bills stay apart.' },
        ] },
        { t: 'keypoints', items: [
          'Core cloud ideas carry across providers.',
          'AWS account, Azure subscription, Google project are the billing boundaries.',
          'Network scope differs; check before designing.',
          'Learn one deeply, translate the rest.',
          'Always clean up what you create.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 13
    {
      id: 'aws-interview', title: 'AWS interview practice', minutes: 21, part: 'Part 6 · Wider view and interview',
      summary: 'Design questions, broken-deployment scenarios and a project that proves you have done it.',
      blocks: [
        { t: 'h', text: 'How cloud interviews work' },
        { t: 'p', text: 'Expect three kinds of question: definitions, "design this" and "this is broken, what now?". For design and debugging, interviewers care about the questions you ask and the trade-offs you name, more than about listing services.' },
        { t: 'diagram', kind: 'flow', title: 'A shape for design answers', direction: 'col', steps: [
          { label: 'Requirements', sub: 'users, traffic, data, budget', tone: 'gray' },
          { label: 'Simple design', sub: 'the fewest parts that work', tone: 'amber' },
          { label: 'Failure', sub: 'what if a server or zone dies?', tone: 'amber' },
          { label: 'Security and cost', sub: 'who can reach what, what bills', tone: 'amber' },
          { label: 'Trade-offs', sub: 'what you would change at 10 times the load', tone: 'green' },
        ] },
        { t: 'hand', text: 'Ask how many users before drawing anything. A design for a hundred people and one for ten million should not look alike.' },
        { t: 'analogy', title: 'A site visit by an architect', text: 'A good architect asks who will live there and what the budget is before drawing a single wall. Then they point out what happens if the power fails. Do the same on the whiteboard.' },
        { t: 'table', title: 'Questions to ask first, and what each changes', head: ['Ask', 'If the answer is', 'Design effect'], rows: [
          ['How many users at the peak?', 'A few hundred', 'One service, no elaborate scaling'],
          ['How much downtime is acceptable?', 'Minutes a year', 'Several zones, automatic failover'],
          ['How much data can be lost?', 'None', 'Synchronous standby and point-in-time recovery'],
          ['Reads or writes heavy?', 'Mostly reads', 'Cache, CDN, read replicas'],
        ] },
        { t: 'h', text: 'Design 1: a web shop that must stay up' },
        { t: 'diagram', kind: 'graph', title: 'A solid first answer', nodes: [
          { id: 'u', label: 'users', x: 4, y: 50, tone: 'gray' },
          { id: 'cf', label: 'CloudFront', x: 24, y: 50, tone: 'amber' },
          { id: 's3', label: 'S3 static files', x: 50, y: 12, tone: 'green' },
          { id: 'alb', label: 'ALB', x: 48, y: 70, tone: 'amber' },
          { id: 'app', label: 'containers, 2 zones', x: 72, y: 70, tone: 'green' },
          { id: 'db', label: 'RDS Multi-AZ', x: 94, y: 45, tone: 'green' },
        ], edges: [
          { from: 'u', to: 'cf', directed: true },
          { from: 'cf', to: 's3', label: 'files', directed: true },
          { from: 'cf', to: 'alb', label: 'API', directed: true },
          { from: 'alb', to: 'app', directed: true },
          { from: 'app', to: 'db', directed: true },
        ] },
        { t: 'table', title: 'Defend each choice', head: ['Choice', 'Reason', 'Cheaper or simpler option'], rows: [
          ['CloudFront and S3', 'Fast static files, no servers', 'Serve from the app at tiny scale'],
          ['ALB and two zones', 'Survives a server or zone failure', 'One instance, accepting downtime'],
          ['Fargate containers', 'No servers to patch', 'EC2 if you want more control'],
          ['Multi-AZ database', 'Automatic failover', 'Single zone with backups for non-critical data'],
          ['SQS for slow work', 'Emails and reports do not delay checkout', 'Do it in the request while volume is low'],
        ] },
        { t: 'h3', text: 'Say the request path aloud' },
        { t: 'diagram', kind: 'seq', title: 'One checkout, with the failure points', actors: ['shopper', 'CloudFront', 'ALB', 'container', 'database'], messages: [
          { from: 0, to: 1, text: 'POST /checkout' },
          { from: 1, to: 2, text: 'forward' },
          { from: 2, to: 3, text: 'pick a healthy task' },
          { from: 3, to: 4, text: 'save the order' },
          { from: 4, to: 3, text: 'saved', dashed: true },
          { from: 3, to: 2, text: '201', dashed: true },
          { from: 2, to: 1, text: '201', dashed: true },
          { from: 1, to: 0, text: '201', dashed: true },
        ] },
        { t: 'table', title: 'If this fails, users see', head: ['Broken part', 'Visible effect', 'What saves you'], rows: [
          ['One container', 'Nothing, or one failed request', 'Health checks and a second copy'],
          ['One zone', 'A short blip', 'Two zones and a standby database'],
          ['The database', 'Errors on every checkout', 'Failover, retries, clear error page'],
          ['A whole Region', 'Outage', 'A disaster recovery plan in another Region'],
        ] },
        { t: 'h', text: 'Debugging scenarios' },
        { t: 'table', title: 'Symptom, first checks', head: ['Symptom', 'First checks'], rows: [
          ['Cannot SSH to an instance', 'Public IP, route to internet gateway, security group port 22, instance status checks, key and user name'],
          ['ALB returns 502 or 503', 'Target health, app listening port, security group from ALB to app, app logs'],
          ['ECS tasks keep stopping', 'Stopped reason, image pull permissions, container logs, health check, memory limit'],
          ['"Access Denied" on S3', '`get-caller-identity`, identity policy, bucket policy, explicit denies, KMS key permission'],
          ['Lambda times out inside a VPC', 'Route to the target: NAT or endpoint, security groups'],
          ['Database refuses connections', 'Security group, connection limit, storage full'],
        ] },
        { t: 'code', lang: 'bash', title: 'Commands to name out loud', code: `aws sts get-caller-identity
aws elbv2 describe-target-health --target-group-arn "$TG"
aws ecs describe-services --cluster shop --services api \\
  --query "services[0].events[:5].message"
aws logs tail /ecs/shop-api --since 15m
aws ec2 describe-instance-status --instance-ids i-0123456789abcdef0`,
          notes: [
            { line: 1, text: 'Confirm which identity and account you are in.' },
            { line: 2, text: 'Shows why each target is unhealthy.' },
            { line: 4, text: 'The latest service events often state the problem in plain words.' },
            { line: 5, text: 'Read what the application said.' },
            { line: 6, text: 'Separates a hardware or system problem from an operating system problem.' },
          ] },
        { t: 'quiz', q: 'An application load balancer returns 503 and its target group has no healthy targets. What do you investigate?', options: ['The billing preferences', 'The S3 lifecycle rules', 'Why the targets fail their health checks', 'The DNS of your laptop'], answer: 2, why: 'With nothing healthy to send traffic to, find out why: the app, port, health path or security group.' },
        { t: 'h3', text: 'Disaster recovery, from cheap to costly' },
        { t: 'table', title: 'Four common strategies for losing a Region', head: ['Strategy', 'Running in the second Region', 'Recovery time', 'Cost'], rows: [
          ['Backup and restore', 'Only copies of data and the code to rebuild', 'Hours', 'Lowest'],
          ['Pilot light', 'Data replicating; servers off', 'Tens of minutes', 'Low'],
          ['Warm standby', 'A small working copy', 'Minutes', 'Medium'],
          ['Multi-site active-active', 'Full capacity serving users', 'Near zero', 'Highest'],
        ] },
        { t: 'diagram', kind: 'flow', title: 'More money buys less downtime', steps: [
          { label: 'backup and restore', tone: 'violet' },
          { label: 'pilot light', tone: 'cyan' },
          { label: 'warm standby', tone: 'amber' },
          { label: 'active-active', tone: 'green' },
        ] },
        { t: 'p', text: 'Pick from the requirement: ask for the RTO and RPO first, then name the cheapest strategy that meets them.' },
        { t: 'h', text: 'Words that need precise answers' },
        { t: 'table', title: 'Pairs interviewers love', head: ['Pair', 'The difference in one line'], rows: [
          ['High availability / disaster recovery', 'Staying up through a failure / recovering after a large one'],
          ['RTO / RPO', 'How long you may be down / how much data you may lose, measured in time'],
          ['Elasticity / scalability', 'Growing and shrinking with demand / ability to handle more'],
          ['Security group / network ACL', 'Stateful, per resource / stateless, per subnet'],
          ['User / role', 'Long-term identity / temporary, assumed identity'],
          ['SQS / SNS', 'A queue that workers pull from / a topic that pushes to all subscribers'],
        ] },
        { t: 'hand', text: 'If you do not know, say how you would find out. "I would check the quota page" beats an invented number every time.' },
        { t: 'h3', text: 'Walkthrough: debug "502 after a deploy"' },
        { t: 'steps', items: [
          { title: 'Scope', text: 'All users, since the release ten minutes ago.' },
          { title: 'Targets', text: '`describe-target-health` shows both targets unhealthy.' },
          { title: 'Service', text: 'The ECS events say tasks fail health checks.' },
          { title: 'Logs', text: 'The app says it listens on port 8080. The target group expects 3000.' },
          { title: 'Act', text: 'Roll back to the previous task definition, then fix the port and release again.' },
        ] },
        { t: 'h', text: 'A portfolio project' },
        { t: 'steps', items: [
          { title: 'Budget first', text: 'Set the alert and secure the account.' },
          { title: 'Deploy something small', text: 'A notes API in a container or Lambda, with a database.' },
          { title: 'Add the operating layer', text: 'Logs with retention, two alarms, tags.' },
          { title: 'Automate', text: 'Deploy from a pipeline, using a role and not stored keys.' },
          { title: 'Write it up and delete it', text: 'A diagram, decisions, what broke, rough cost, then remove the resources.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Certifications', text: 'Entry certificates such as AWS Certified Cloud Practitioner or Solutions Architect Associate can help you structure study. They support a project; they do not replace one.' },
        { t: 'quiz', q: 'A system may be offline for 4 hours but can lose at most 5 minutes of data. Which statement is correct?', options: ['RTO is 4 hours and RPO is 5 minutes', 'RTO is 5 minutes and RPO is 4 hours', 'Both are 4 hours', 'Neither term applies'], answer: 0, why: 'RTO is the tolerated downtime. RPO is the tolerated window of data loss.' },
        { t: 'h', text: 'Design 2: process uploaded videos' },
        { t: 'p', text: 'A second favourite: users upload large files that take minutes to process. The key insight is to separate accepting the file from doing the work.' },
        { t: 'diagram', kind: 'flow', title: 'Decoupled processing', direction: 'row', steps: [
          { label: 'Browser', sub: 'uploads with a presigned URL', tone: 'gray' },
          { label: 'S3', sub: 'sends an event', tone: 'green' },
          { label: 'SQS', sub: 'holds the jobs', tone: 'amber' },
          { label: 'Workers', sub: 'containers, scale on queue length', tone: 'amber' },
          { label: 'Results', sub: 'second bucket and a status record', tone: 'green' },
        ] },
        { t: 'p', text: 'Explain why: the file never passes through your web servers, a traffic spike only makes the queue longer, a crashed worker leaves the job to be retried, and failures collect in a dead-letter queue. Mention that jobs must be safe to repeat, and that the message must stay hidden from other workers for longer than one job takes (the **visibility timeout**).' },
        { t: 'callout', kind: 'mistake', title: 'Naming ten services for a tiny problem', text: 'It sounds like a brochure. Start with the fewest parts that meet the requirement, then say what would push you to add each next one.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Answer aloud in two minutes: "Host a static website on AWS with your own domain." A strong answer covers a private S3 bucket, CloudFront with access restricted to it, a certificate from ACM (issued in `us-east-1` for CloudFront), a Route 53 alias record, and a deploy step that uploads files and invalidates the cache.' },
        { t: 'qa', title: 'Rapid fire', items: [
          { q: 'How would you host a static website?', a: 'Files in a private S3 bucket, CloudFront in front with access to the bucket, a certificate from ACM, and DNS in Route 53.' },
          { q: 'How do you deploy from an automated build pipeline without long-lived keys?', a: 'Let the pipeline provider prove its identity with OpenID Connect, a standard sign-in protocol, and assume a narrowly scoped IAM role for temporary credentials.' },
          { q: 'How do you survive a Region failure?', a: 'Decide RTO and RPO first. Options range from backups copied to another Region, to a small standby environment, to running actively in both. Each step costs more and recovers faster.' },
          { q: 'What would you check before calling a setup production ready?', a: 'No single points of failure, tested backups and restore, least privilege, no public data stores, alarms with an owner, logs retained, infrastructure in code and a cost alert.' },
        ] },
        { t: 'keypoints', items: [
          'Ask requirements, then design simply and discuss failure.',
          'Debug along the path: identity, network, health, logs.',
          'Know RTO, RPO and the classic pairs.',
          'Show one small project you built, monitored and cleaned up.',
          'Admit gaps and explain how you would check.',
        ] },
      ],
    },
  ],
};
