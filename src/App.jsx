import './App.css'



import { useState } from 'react'
function App() {
  const [selectedCategory, setSelectedCategory] = useState('全部')

  const menus = [
    { id: 1, name: 'カレー', category: 'ご飯' },
    { id: 2, name: 'ラーメン', category: 'ご飯' },
    { id: 3, name: 'コーヒー', category: '飲み物' },
    { id: 4, name: 'オレンジジュース', category: '飲み物' },
    { id: 5, name: 'ケーキ', category: 'デザート' },
    { id: 6, name: 'アイス', category: 'デザート' },
  ]

  const categories = ['全部', 'ご飯', '飲み物', 'デザート']

  const filteredMenus = menus.filter(
    (menu) => selectedCategory === '全部' || menu.category === selectedCategory
  )

  return (
    <div className="app">
      <div>
        <h1>メニュー一覧</h1>
        <p className="description">
          ボタンをクリックすると、カテゴリごとにメニューを絞り込めます。
        </p>
        <div className="category-buttons">
          {categories.map((category) => (
            <button
              key={category}
              className="category-button"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
        <ul className="menu-list">
          {/* mapでメニュー一覧を表示する */}
          {filteredMenus.map((menu) => (
            <li key={menu.id} className="menu-card">
              <span className="menu-name">{menu.name}</span>
              <span className="menu-category">{menu.category}</span>
            </li>
          ))}
        </ul>
    </div>
  )
}

export default App
