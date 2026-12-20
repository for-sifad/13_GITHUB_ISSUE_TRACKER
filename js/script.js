const loadAllIssues = () => {
    loadSpinner(true);

    const url = 'https://phi-lab-server.vercel.app/api/v1/lab/issues';

    fetch(url)
        .then((res) => res.json())
        .then((data) => displayAllIssues(data.data))
};

const showDetails = (id) => {
    const url = `https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`;

    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            const modal = document.getElementById('details_modal');

            const issue = data.data;
            modal.innerHTML = `
                 <div class="modal-box">

            <!-- Issue Title -->
            <h3 class="text-lg font-bold">
                ${issue.title}
            </h3>

            <!-- Issue Info -->
            <div class="flex items-center gap-2 py-2">

                <span class="badge ${issue.status === 'open' ? 'badge-success' : 'badge-neutral'} badge-xs text-white">
                    ${issue.status === 'open' ? 'Opened' : 'Closed'}
                </span>

                <span class="text-xs text-gray-500">
                    Opened by ${issue.author}
                </span>

                <span class="text-xs text-gray-400">
                    • ${new Date(issue.createdAt).toLocaleDateString('en-US')}
                </span>

            </div>

            <!-- Labels -->
            <div class="flex items-center gap-2 py-2 flex-wrap">

                ${issue.labels.map(label => `
                    <span class="badge badge-xs bg-red-50 text-red-500 border-red-200">
                        ${label.toUpperCase()}
                    </span>
                `).join('')}

            </div>

            <!-- Description -->
            <p class="py-4 text-sm text-gray-500">
                ${issue.description}
            </p>

            <!-- Assignee & Priority -->
            <div class="bg-gray-50 rounded-md p-4 grid grid-cols-2 gap-4">

                <div>
                    <p class="text-xs text-gray-400 mb-1">
                        Assignee:
                    </p>

                    <h4 class="text-sm font-semibold text-gray-800">
                        ${issue.assignee || 'Unassigned'}
                    </h4>
                </div>

                <div>
                    <p class="text-xs text-gray-400 mb-1">
                        Priority:
                    </p>

                    <span class="badge badge-xs ${issue.priority === 'high'
                    ? 'badge-error'
                    : issue.priority === 'medium'
                        ? 'badge-warning'
                        : 'badge-success'
                } text-white">
                        ${issue.priority.toUpperCase()}
                    </span>
                </div>

            </div>

            <div class="modal-action">
                <form method="dialog">
                    <button class="btn">Close</button>
                </form>
            </div>

        </div>
    `;

            modal.showModal();
            modal.querySelector('button').blur();
        });
};

const displayAllIssues = (issues) => {
    setTotaIssues(issues.length);

    const issuesParent = document.getElementById('issues-container');
    issuesParent.innerHTML = '';

    issues.forEach(issue => {
        const article = document.createElement('article');

        article.innerHTML = `
  <div onclick='showDetails(${issue.id})' class="articles bg-white border border-gray-200 border-t-2 border-t-emerald-500 rounded-md p-3 shadow-sm cursor-pointer">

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

document.getElementById('input')
    .addEventListener('keyup', (e) => {
        const input = e.target.value;

        const url = `https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${input}`;

        fetch(url)
            .then((res) => res.json())
            .then((data) => displayAllIssues(data.data))
    });

loadAllIssues();


