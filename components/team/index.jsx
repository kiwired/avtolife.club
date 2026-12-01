import React from 'react'

import css from './index.module.scss'

export default function Team() {

	const list = [
		{
			picture: '/img/team/anton.jpg',
			name: 'Антон',
			position: 'Основатель студии'
		},
		{
			picture: '/img/team/ilya.jpg',
			name: 'Илья',
			position: 'Старший детейлер, установщик'
		},
		{
			picture: '/img/team/viktor.jpg',
			name: 'Виктор',
			position: 'Специалист по тонировке'
		},
		{
			picture: '/img/team/ivan.jpg',
			name: 'Иван',
			position: 'Детейлинг-мастер'
		},
		{
			picture: '/img/team/anna.jpg',
			name: 'Анна',
			position: 'Администратор'
		},
		{
			picture: '/img/team/nukolay.jpg',
			name: 'Николай',
			position: 'Установщик доп.оборудования'
		},
		{
			picture: '/img/team/dmitrii.jpg',
			name: 'Дмитрий',
			position: 'Автоэлектрик, установщик'
		},
	]

	return (
		<div className={css.team}>
			<div className={css.inner}>

				<h2 className={css.title}>Наша команда</h2>

				<div className={css.list}>
					{list.map((val, key) => (
						<div key={key} className={css.item}>

							{val.picture && (
								<img className={css.img} src={val.picture} />
							)}

							<div className={css.name}>
								{val.name}
							</div>

							<div className={css.position}>
								{val.position}
							</div>

						</div>
					))}
				</div>

			</div>
		</div>
	)
}
