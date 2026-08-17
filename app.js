let web3;
let contract;
let account;

const contractAddress = 'CONTRACT_ADDRESS'; // Оновити після деплою
const contractABI = [
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "id",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "string",
        "name": "content",
        "type": "string"
      },
      {
        "indexed": false,
        "internalType": "address",
        "name": "author",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "timestamp",
        "type": "uint256"
      }
    ],
    "name": "PostCreated",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "id",
        "type": "uint256"
      }
    ],
    "name": "PostDeleted",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "id",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "address",
        "name": "user",
        "type": "address"
      }
    ],
    "name": "PostLiked",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "id",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "address",
        "name": "user",
        "type": "address"
      }
    ],
    "name": "PostUnliked",
    "type": "event"
  },
  {
    "inputs": [
      {
        "internalType": "string",
        "name": "_content",
        "type": "string"
      }
    ],
    "name": "createPost",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "_id",
        "type": "uint256"
      }
    ],
    "name": "deletePost",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "_user",
        "type": "address"
      }
    ],
    "name": "getAllPosts",
    "outputs": [
      {
        "components": [
          {
            "internalType": "uint256",
            "name": "id",
            "type": "uint256"
          },
          {
            "internalType": "string",
            "name": "content",
            "type": "string"
          },
          {
            "internalType": "address",
            "name": "author",
            "type": "address"
          },
          {
            "internalType": "uint256",
            "name": "timestamp",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "likes",
            "type": "uint256"
          },
          {
            "internalType": "bool",
            "name": "likedByUser",
            "type": "bool"
          }
        ],
        "internalType": "struct Posts.PostView[]",
        "name": "",
        "type": "tuple[]"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "_author",
        "type": "address"
      },
      {
        "internalType": "address",
        "name": "_user",
        "type": "address"
      }
    ],
    "name": "getPostsByAuthor",
    "outputs": [
      {
        "components": [
          {
            "internalType": "uint256",
            "name": "id",
            "type": "uint256"
          },
          {
            "internalType": "string",
            "name": "content",
            "type": "string"
          },
          {
            "internalType": "address",
            "name": "author",
            "type": "address"
          },
          {
            "internalType": "uint256",
            "name": "timestamp",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "likes",
            "type": "uint256"
          },
          {
            "internalType": "bool",
            "name": "likedByUser",
            "type": "bool"
          }
        ],
        "internalType": "struct Posts.PostView[]",
        "name": "",
        "type": "tuple[]"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "_id",
        "type": "uint256"
      },
      {
        "internalType": "address",
        "name": "_user",
        "type": "address"
      }
    ],
    "name": "hasLiked",
    "outputs": [
      {
        "internalType": "bool",
        "name": "",
        "type": "bool"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "_id",
        "type": "uint256"
      }
    ],
    "name": "likePost",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "postCount",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "name": "posts",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "id",
        "type": "uint256"
      },
      {
        "internalType": "string",
        "name": "content",
        "type": "string"
      },
      {
        "internalType": "address",
        "name": "author",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "timestamp",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "likes",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "_id",
        "type": "uint256"
      }
    ],
    "name": "unlikePost",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
];

let currentFilter = null;

async function init() {
    if (typeof window.ethereum !== 'undefined') {
        web3 = new Web3(window.ethereum);
        try {
            const accounts = await ethereum.request({ method: 'eth_requestAccounts' });
            account = accounts[0];
            contract = new web3.eth.Contract(contractABI, contractAddress);
            await loadPosts();
        } catch (error) {
            console.error('User denied account access', error);
        }
    } else {
        alert('MetaMask не встановлено!');
    }
}

async function loadPosts() {
    try {
        let posts;
        if (currentFilter) {
            posts = await contract.methods.getPostsByAuthor(currentFilter, account).call();
        } else {
            posts = await contract.methods.getAllPosts(account).call();
        }

        const container = document.getElementById('postsContainer');
        container.innerHTML = '';

        posts.forEach(post => {
            const card = document.createElement('div');
            card.className = 'card mb-3';
            const date = new Date(Number(post.timestamp) * 1000).toLocaleString('uk-UA');
            const isAuthor = post.author.toLowerCase() === account.toLowerCase();

            const likeBtn = post.likedByUser
                ? `<button class="btn btn-sm btn-danger" onclick="unlikePost(${post.id})">Видалити лайк</button>`
                : `<button class="btn btn-sm btn-success" onclick="likePost(${post.id})">Лайк</button>`;

            const deleteBtn = isAuthor
                ? `<button class="btn btn-sm btn-danger" onclick="deletePost(${post.id})">Видалити</button>`
                : '';

            card.innerHTML = `
                <div class="card-body">
                    <p class="card-text">${post.content}</p>
                    <p class="text-muted mb-2">
                        <small>Автор: ${post.author}</small><br>
                        <small>Дата: ${date}</small><br>
                        <small>Лайків: ${post.likes}</small>
                    </p>
                    <div>
                        ${likeBtn}
                        ${deleteBtn}
                    </div>
                </div>
            `;
            container.appendChild(card);
        });
    } catch (error) {
        console.error('Помилка завантаження постів:', error);
    }
}

async function likePost(postId) {
    try {
        await contract.methods.likePost(postId).send({ from: account });
        await loadPosts();
    } catch (error) {
        console.error('Помилка лайку:', error);
        alert('Помилка лайку');
    }
}

async function unlikePost(postId) {
    try {
        await contract.methods.unlikePost(postId).send({ from: account });
        await loadPosts();
    } catch (error) {
        console.error('Помилка видалення лайку:', error);
        alert('Помилка видалення лайку');
    }
}

async function deletePost(postId) {
    try {
        await contract.methods.deletePost(postId).send({ from: account });
        await loadPosts();
    } catch (error) {
        console.error('Помилка видалення поста:', error);
        alert('Помилка видалення поста');
    }
}

document.getElementById('createPostForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const content = document.getElementById('postContent').value;

    try {
        await contract.methods.createPost(content).send({ from: account });
        document.getElementById('createPostForm').reset();
        await loadPosts();
    } catch (error) {
        console.error('Помилка створення поста:', error);
        alert('Помилка створення поста');
    }
});

document.getElementById('filterBtn').addEventListener('click', async () => {
    const filterValue = document.getElementById('authorFilter').value.trim();
    if (web3.utils.isAddress(filterValue)) {
        currentFilter = filterValue;
        await loadPosts();
    } else {
        alert('Некоректна адреса');
    }
});

document.getElementById('resetBtn').addEventListener('click', async () => {
    currentFilter = null;
    document.getElementById('authorFilter').value = '';
    await loadPosts();
});

window.addEventListener('load', init);
