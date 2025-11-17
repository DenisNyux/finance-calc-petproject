import { useState } from 'react';
import { Box, Button, Heading } from '@/shared/ui';

export const ComponentsPage = () => {
  const [loading, setLoading] = useState(false);

  const handleLoadingClick = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
      <Box direction="column" spacing="large" padding="medium">
        {/* Heading Section */}
        <Box direction="column" spacing="medium">
          <Heading level={1}>UI Компоненты</Heading>
          <Heading level={2}>Heading</Heading>
          
          <Box direction="column" spacing="small">
            <Heading level={3}>Уровни заголовков</Heading>
            <Box direction="column" spacing="small">
              <Heading level={1}>Заголовок уровня 1</Heading>
              <Heading level={2}>Заголовок уровня 2</Heading>
              <Heading level={3}>Заголовок уровня 3</Heading>
              <Heading level={4}>Заголовок уровня 4</Heading>
              <Heading level={5}>Заголовок уровня 5</Heading>
              <Heading level={6}>Заголовок уровня 6</Heading>
            </Box>
          </Box>

          <Box direction="column" spacing="small">
            <Heading level={3}>Размеры</Heading>
            <Box direction="column" spacing="small">
              <Heading level={2} size="xs">Размер xs</Heading>
              <Heading level={2} size="sm">Размер sm</Heading>
              <Heading level={2} size="md">Размер md</Heading>
              <Heading level={2} size="lg">Размер lg</Heading>
              <Heading level={2} size="xl">Размер xl</Heading>
              <Heading level={2} size="2xl">Размер 2xl</Heading>
              <Heading level={2} size="3xl">Размер 3xl</Heading>
              <Heading level={2} size="4xl">Размер 4xl</Heading>
            </Box>
          </Box>

          <Box direction="column" spacing="small">
            <Heading level={3}>Веса шрифта</Heading>
            <Box direction="column" spacing="small">
              <Heading level={2} weight="normal">Вес normal (400)</Heading>
              <Heading level={2} weight="medium">Вес medium (500)</Heading>
              <Heading level={2} weight="semibold">Вес semibold (600)</Heading>
              <Heading level={2} weight="bold">Вес bold (700)</Heading>
            </Box>
          </Box>

          <Box direction="column" spacing="small">
            <Heading level={3}>Кастомный тег</Heading>
            <Box direction="column" spacing="small">
              <Heading level={1} as="h3">H1 по смыслу, но рендерится как H3</Heading>
              <Heading level={2} as="h4">H2 по смыслу, но рендерится как H4</Heading>
            </Box>
          </Box>
        </Box>

        {/* Button Section */}
        <Box direction="column" spacing="medium">
          <Heading level={2}>Button</Heading>
          
          <Box direction="column" spacing="small">
            <Heading level={3}>Варианты</Heading>
            <Box direction="row" spacing="small" style={{ flexWrap: 'wrap' }}>
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
            </Box>
          </Box>

          <Box direction="column" spacing="small">
            <Heading level={3}>Состояния</Heading>
            <Box direction="row" spacing="small" style={{ flexWrap: 'wrap' }}>
              <Button>Обычная кнопка</Button>
              <Button disabled>Отключенная</Button>
              <Button loading={loading} onClick={handleLoadingClick}>
                {loading ? 'Загрузка...' : 'Нажми для загрузки'}
              </Button>
              <Button disabled loading>Отключена с загрузкой</Button>
            </Box>
          </Box>

          <Box direction="column" spacing="small">
            <Heading level={3}>Типы</Heading>
            <Box direction="row" spacing="small" style={{ flexWrap: 'wrap' }}>
              <Button type="button">Type button</Button>
              <Button type="submit">Type submit</Button>
              <Button type="reset">Type reset</Button>
            </Box>
          </Box>

          <Box direction="column" spacing="small">
            <Heading level={3}>Доступность</Heading>
            <Box direction="row" spacing="small" style={{ flexWrap: 'wrap' }}>
              <Button aria-label="Кнопка с описанием">Кнопка</Button>
              <Button aria-label="Доступная кнопка" aria-describedby="button-desc">
                С описанием
              </Button>
              <span id="button-desc" style={{ display: 'none' }}>
                Дополнительное описание для скринридеров
              </span>
            </Box>
          </Box>
        </Box>

        {/* Box Section */}
        <Box direction="column" spacing="medium">
          <Heading level={2}>Box</Heading>
          
          <Box direction="column" spacing="small">
            <Heading level={3}>Направление (direction)</Heading>
            <Box direction="row" spacing="small" style={{ flexWrap: 'wrap' }}>
              <Box direction="row" spacing="small" padding="small" style={{ border: '1px solid var(--border-color)', borderRadius: '4px' }}>
                <Box style={{ padding: '8px', background: 'var(--bg-secondary)' }}>1</Box>
                <Box style={{ padding: '8px', background: 'var(--bg-secondary)' }}>2</Box>
                <Box style={{ padding: '8px', background: 'var(--bg-secondary)' }}>3</Box>
              </Box>
              <Box direction="column" spacing="small" padding="small" style={{ border: '1px solid var(--border-color)', borderRadius: '4px' }}>
                <Box style={{ padding: '8px', background: 'var(--bg-secondary)' }}>1</Box>
                <Box style={{ padding: '8px', background: 'var(--bg-secondary)' }}>2</Box>
                <Box style={{ padding: '8px', background: 'var(--bg-secondary)' }}>3</Box>
              </Box>
            </Box>
          </Box>

          <Box direction="column" spacing="small">
            <Heading level={3}>Отступы (padding)</Heading>
            <Box direction="row" spacing="small" style={{ flexWrap: 'wrap' }}>
              <Box padding="none" style={{ border: '1px solid var(--border-color)', borderRadius: '4px', background: 'var(--bg-secondary)' }}>
                <Box>padding: none</Box>
              </Box>
              <Box padding="small" style={{ border: '1px solid var(--border-color)', borderRadius: '4px', background: 'var(--bg-secondary)' }}>
                <Box>padding: small</Box>
              </Box>
              <Box padding="medium" style={{ border: '1px solid var(--border-color)', borderRadius: '4px', background: 'var(--bg-secondary)' }}>
                <Box>padding: medium</Box>
              </Box>
              <Box padding="large" style={{ border: '1px solid var(--border-color)', borderRadius: '4px', background: 'var(--bg-secondary)' }}>
                <Box>padding: large</Box>
              </Box>
            </Box>
          </Box>

          <Box direction="column" spacing="small">
            <Heading level={3}>Расстояние между элементами (spacing)</Heading>
            <Box direction="row" spacing="small" style={{ flexWrap: 'wrap' }}>
              <Box direction="row" spacing="none" style={{ border: '1px solid var(--border-color)', borderRadius: '4px', background: 'var(--bg-secondary)' }}>
                <Box style={{ padding: '8px', background: 'var(--bg-primary)' }}>1</Box>
                <Box style={{ padding: '8px', background: 'var(--bg-primary)' }}>2</Box>
                <Box style={{ padding: '8px', background: 'var(--bg-primary)' }}>3</Box>
              </Box>
              <Box direction="row" spacing="small" style={{ border: '1px solid var(--border-color)', borderRadius: '4px', background: 'var(--bg-secondary)' }}>
                <Box style={{ padding: '8px', background: 'var(--bg-primary)' }}>1</Box>
                <Box style={{ padding: '8px', background: 'var(--bg-primary)' }}>2</Box>
                <Box style={{ padding: '8px', background: 'var(--bg-primary)' }}>3</Box>
              </Box>
              <Box direction="row" spacing="medium" style={{ border: '1px solid var(--border-color)', borderRadius: '4px', background: 'var(--bg-secondary)' }}>
                <Box style={{ padding: '8px', background: 'var(--bg-primary)' }}>1</Box>
                <Box style={{ padding: '8px', background: 'var(--bg-primary)' }}>2</Box>
                <Box style={{ padding: '8px', background: 'var(--bg-primary)' }}>3</Box>
              </Box>
              <Box direction="row" spacing="large" style={{ border: '1px solid var(--border-color)', borderRadius: '4px', background: 'var(--bg-secondary)' }}>
                <Box style={{ padding: '8px', background: 'var(--bg-primary)' }}>1</Box>
                <Box style={{ padding: '8px', background: 'var(--bg-primary)' }}>2</Box>
                <Box style={{ padding: '8px', background: 'var(--bg-primary)' }}>3</Box>
              </Box>
            </Box>
          </Box>

          <Box direction="column" spacing="small">
            <Heading level={3}>Семантические теги (as)</Heading>
            <Box direction="column" spacing="small">
              <Box as="section" padding="small" style={{ border: '1px solid var(--border-color)', borderRadius: '4px' }}>
                Box как section
              </Box>
              <Box as="article" padding="small" style={{ border: '1px solid var(--border-color)', borderRadius: '4px' }}>
                Box как article
              </Box>
              <Box as="header" padding="small" style={{ border: '1px solid var(--border-color)', borderRadius: '4px' }}>
                Box как header
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Комбинированные примеры */}
        <Box direction="column" spacing="medium">
          <Heading level={2}>Комбинированные примеры</Heading>
          
          <Box direction="column" spacing="medium" style={{ border: '1px solid var(--border-color)', borderRadius: '8px' }}>
            <Heading level={3}>Карточка с заголовком и кнопками</Heading>
            <Box direction="column" spacing="small">
              <p>Это пример использования нескольких компонентов вместе для создания карточки.</p>
              <Box direction="row" spacing="small" style={{ flexWrap: 'wrap' }}>
                <Button variant="primary">Действие 1</Button>
                <Button variant="secondary">Действие 2</Button>
              </Box>
            </Box>
          </Box>

          <Box direction="row" spacing="medium" style={{ border: '1px solid var(--border-color)', borderRadius: '8px', flexWrap: 'wrap' }}>
            <Box direction="column" spacing="small" style={{ flex: '1', minWidth: '200px' }}>
              <Heading level={4}>Колонка 1</Heading>
              <p>Содержимое первой колонки с текстом и кнопкой.</p>
              <Button variant="primary">Кнопка</Button>
            </Box>
            <Box direction="column" spacing="small" style={{ flex: '1', minWidth: '200px' }}>
              <Heading level={4}>Колонка 2</Heading>
              <p>Содержимое второй колонки с текстом и кнопкой.</p>
              <Button variant="secondary">Кнопка</Button>
            </Box>
          </Box>
        </Box>
      </Box>
  );
};
