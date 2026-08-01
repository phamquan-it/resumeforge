// src/components/TemplatePicker.tsx
// Component dùng chung cho các "chọn mẫu" (Template Selector) của CV.
import React, { useState } from 'react';
import { Input, Empty, Divider, Typography, List, Tag } from 'antd';

const { Text } = Typography;

interface TemplatePickerProps<T> {
  items: T[];
  /** Các item được gợi ý theo input hiện tại (tùy chọn). */
  suggestedItems?: T[];
  /** Các item đã dùng gần đây (tùy chọn). */
  recentItems?: T[];
  /** Các item phổ biến (tùy chọn). */
  popularItems?: T[];
  placeholder?: string;
  /** Render phần lọc nhóm (category). Người gọi tự cài state filter. */
  renderCategoryFilter?: React.ReactNode;
  /** Render nội dung chi tiết của item. */
  renderItem: (item: T) => React.ReactNode;
  /** Bộ lọc tìm kiếm theo từ khóa. */
  searchFilter: (item: T, term: string) => boolean;
  onSelect: (item: T) => void;
  /** Khi người dùng muốn "thêm mới". */
  onAddNew?: () => void;
  addNewLabel?: string;
}

export function TemplatePicker<T>({
  items,
  suggestedItems = [],
  recentItems = [],
  popularItems = [],
  placeholder = 'Tìm kiếm...',
  renderCategoryFilter,
  renderItem,
  searchFilter,
  onSelect,
  onAddNew,
  addNewLabel = 'Thêm mới',
}: TemplatePickerProps<T>) {
  const [search, setSearch] = useState('');
  const hasSearch = search.trim().length > 0;

  const filtered = hasSearch ? items.filter((item) => searchFilter(item, search.trim())) : items;

  const renderRow = (item: T) => (
    <List.Item
      onClick={() => onSelect(item)}
      style={{ cursor: 'pointer' }}
      actions={[<Tag key="usage" color="gold">⭐ {usageOf(item)}</Tag>]}
    >
      {renderItem(item)}
    </List.Item>
  );

  return (
    <div>
      <Input.Search
        placeholder={placeholder}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        allowClear
        style={{ marginBottom: 8 }}
      />

      {renderCategoryFilter}

      <div style={{ maxHeight: 360, overflowY: 'auto' }}>
        {hasSearch ? (
          filtered.length > 0 ? (
            <>
              <Divider style={{ margin: '4px 0' }}>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  Kết quả ({filtered.length})
                </Text>
              </Divider>
              <List size="small" dataSource={filtered} renderItem={renderRow} />
            </>
          ) : (
            <Empty description="Không tìm thấy mẫu phù hợp" image={Empty.PRESENTED_IMAGE_SIMPLE} />
          )
        ) : (
          <>
            {renderSection('Gợi ý', suggestedItems, renderRow)}
            {renderSection('Đã sử dụng gần đây', recentItems, renderRow)}
            {renderSection('Phổ biến', popularItems, renderRow)}
            {suggestedItems.length === 0 && recentItems.length === 0 && popularItems.length === 0 && (
              <AllItems items={items} renderRow={renderRow} />
            )}
          </>
        )}
      </div>

      {onAddNew && (
        <Divider style={{ margin: '8px 0' }}>
          <Typography.Link onClick={onAddNew}>+ {addNewLabel}</Typography.Link>
        </Divider>
      )}
    </div>
  );
}

function AllItems<T>({
  items,
  renderRow,
}: {
  items: T[];
  renderRow: (item: T) => React.ReactNode;
}) {
  return (
    <>
      <Divider style={{ margin: '4px 0' }}>
        <Text type="secondary" style={{ fontSize: 12 }}>Tất cả</Text>
      </Divider>
      <List size="small" dataSource={items.slice(0, 8)} renderItem={renderRow} />
      {items.length > 8 && (
        <Text type="secondary" style={{ display: 'block', textAlign: 'center', marginTop: 4 }}>
          + {items.length - 8} mẫu khác...
        </Text>
      )}
    </>
  );
}

function renderSection<T>(
  title: string,
  list: T[],
  renderRow: (item: T) => React.ReactNode
) {
  if (list.length === 0) return null;
  return (
    <React.Fragment key={title}>
      <Divider style={{ margin: '4px 0' }}>
        <Text type="secondary" style={{ fontSize: 12 }}>{title}</Text>
      </Divider>
      <List size="small" dataSource={list} renderItem={renderRow} />
    </React.Fragment>
  );
}

function usageOf<T>(item: T): number {
  const anyItem = item as unknown as { usageCount?: number };
  return anyItem.usageCount ?? 0;
}
