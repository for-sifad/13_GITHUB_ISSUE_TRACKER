const loadAllIssues = () => {
    loadSpinner(true);

    const url = 'https://phi-lab-server.vercel.app/api/v1/lab/issues';

    fetch(url)
        .then((res) => res.json())
        .then((data) => displayAllIssues(data.data))
};

const displayAllIssues = (issues) => {
    setTotaIssues(issues.length);

    const issuesParent = document.getElementById('issues-container');
    issuesParent.innerHTML = '';

    issues.forEach(issue => {
        const article = document.createElement('article');

        article.innerHTML = `
  <div class="articles bg-white border border-gray-200 border-t-2 border-t-emerald-500 rounded-md p-3 shadow-sm">

                <!-- Card Header -->
                <div class="flex items-center justify-between mb-3">

                    <div class="flex items-center gap-1">
                    <img class='w-4' src='./assets/Open-Status.png' />

                        <span class="text-[9px] font-medium text-gray-500">
                            ${issue.status}
                        </span>
                    </div>

                   <span class="badge badge-xs ${issue.priority === 'high'
                ? 'bg-red-50 text-red-500 border-red-200'
                : issue.priority === 'medium'
                    ? 'bg-yellow-50 text-yellow-600 border-yellow-200'
                    : 'bg-green-50 text-gray-600 border-gray-200'
            } text-[8px]">
                ${issue.priority.toUpperCase()}
                </span>
                </div>


                <!-- Title -->
                <h3 class="text-[11px] font-semibold text-gray-800 leading-4 mb-1">
                    ${issue.title}
                </h3>


                <!-- Description -->
                <p class="text-[9px] text-gray-500 leading-4 mb-3">
                    ${issue.description}
                </p>


                <!-- Labels -->
                <div class="flex items-center flex-wrap gap-1 mb-3">

                    <span class="badge badge-xs bg-red-50 text-red-500 border-red-200 text-[8px]">
                        ${issue.labels[0].toUpperCase()}
                    </span>

                    ${issue.labels[1] ? `<span class="badge badge-xs bg-yellow-50 text-yellow-600 border-yellow-200 text-[8px]"> ${issue.labels[1].toUpperCase()} </span>` : ''}
                </div>


                <!-- Divider -->
                <div class="border-t border-gray-100 pt-2 flex items-center justify-between">

                    <div class="flex items-center gap-1">
                        <i class="fa-regular fa-user text-[9px] text-gray-400"></i>

                        <span class="text-[9px] text-gray-500">
                            ${issue.author}
                        </span>
                    </div>

                    <span class="text-[9px] text-gray-400">
                        ${new Date(issue.createdAt).toLocaleDateString('en-US')}
                    </span>

                </div>

            </div>
        `;

        issuesParent.appendChild(article);
    })

    loadSpinner(false);
};

const loadSpinner = (status) => {
    const articles = document.querySelectorAll('.articles');
    const spinner = document.getElementById('spinner');

    if (status) {
        articles.forEach(article => {
            article.classList.add('hidden');
        });
        spinner.classList.remove('hidden');
    } else {
        articles.forEach(article => {
            article.classList.remove('hidden');
        });
        spinner.classList.add('hidden');
    }
};

const setActiveClass = (tag) => {
    const allTabs = document.querySelectorAll('.tab-btn');
    allTabs.forEach(tab => {
        tab.classList.remove('active')
    })

    const tab = document.getElementById(tag);
    tab.classList.add('active')
};

const setTotaIssues = (total) => {
    const totalIssues = document.getElementById('total-issues');
    totalIssues.innerText = total;
};

const loadSpecificIssues = async (tag) => {
    loadSpinner(true);

    const url = 'https://phi-lab-server.vercel.app/api/v1/lab/issues';

    const res = await fetch(url)
    const data = await res.json();

    const issues = data.data;
    const openIssues = issues.filter(issue => issue.status === tag);

    setActiveClass(tag);

    if (tag === 'all') {
        displayAllIssues(issues);
    } else {
        displayAllIssues(openIssues);
    };
};

loadAllIssues();


