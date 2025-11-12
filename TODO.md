# TODO List - Quản Lý Gia Sản

## Trạng thái các Page

### ✅ Đã hoàn thành
- [x] `/dashboard` - Dashboard chính
- [x] `/dashboard/tong-quan-tai-chinh` - Tổng quan tài chính
- [x] `/dashboard/thu-nhap-chi-tieu` - Thu nhập & Chi tiêu
- [x] `/dashboard/ngan-sach` - Ngân sách
- [x] `/dashboard/cong-no` - Công nợ
- [x] `/dashboard/doanh-nghiep-so-huu` - Doanh nghiệp sở hữu
- [x] `/dashboard/gop-von` - Góp vốn & cổ phần
- [x] `/dashboard/tai-san-tai-chinh` - Tài sản tài chính
- [x] `/dashboard/bat-dong-san` - Bất động sản

## Chi tiết từng Page

### 1. Ngân sách (`/dashboard/ngan-sach`) ✅
**Mô tả**: Quản lý và theo dõi ngân sách theo các hạng mục chi tiêu
**Components đã tạo**:
- ✅ `BudgetOverview.tsx` - Tổng quan ngân sách
- ✅ `BudgetCategoryList.tsx` - Danh sách hạng mục ngân sách
- ✅ `BudgetProgressChart.tsx` - Biểu đồ tiến độ ngân sách
- ✅ `BudgetComparison.tsx` - So sánh ngân sách các tháng

### 2. Công nợ (`/dashboard/cong-no`) ✅
**Mô tả**: Quản lý các khoản nợ phải trả và nợ phải thu
**Components đã tạo**:
- ✅ `DebtOverview.tsx` - Tổng quan công nợ
- ✅ `DebtPayableList.tsx` - Danh sách nợ phải trả
- ✅ `DebtReceivableList.tsx` - Danh sách nợ phải thu
- ✅ `DebtTimeline.tsx` - Lịch trả nợ
- ✅ `DebtAnalysis.tsx` - Phân tích công nợ

### 3. Doanh nghiệp sở hữu (`/dashboard/doanh-nghiep-so-huu`) ✅
**Mô tả**: Quản lý các doanh nghiệp mà người dùng sở hữu
**Components đã tạo**:
- ✅ `BusinessOverview.tsx` - Tổng quan doanh nghiệp
- ✅ `BusinessList.tsx` - Danh sách doanh nghiệp
- ✅ `BusinessPerformance.tsx` - Hiệu suất kinh doanh
- ✅ `BusinessFinancials.tsx` - Tài chính doanh nghiệp

### 4. Góp vốn & cổ phần (`/dashboard/gop-von`) ✅
**Mô tả**: Quản lý các khoản đầu tư góp vốn và cổ phần
**Components đã tạo**:
- ✅ `EquityOverview.tsx` - Tổng quan góp vốn
- ✅ `EquityList.tsx` - Danh sách khoản góp vốn
- ✅ `EquityPerformance.tsx` - Hiệu suất đầu tư
- ✅ `EquityDistribution.tsx` - Phân bổ cổ phần

### 5. Tài sản tài chính (`/dashboard/tai-san-tai-chinh`) ✅
**Mô tả**: Quản lý các tài sản tài chính như cổ phiếu, trái phiếu, quỹ đầu tư
**Components đã tạo**:
- ✅ `FinancialAssetsOverview.tsx` - Tổng quan tài sản tài chính
- ✅ `AssetPortfolio.tsx` - Danh mục đầu tư
- ✅ `AssetPerformance.tsx` - Hiệu suất đầu tư
- ✅ `AssetAllocation.tsx` - Phân bổ tài sản
- ✅ `AssetTransactions.tsx` - Lịch sử giao dịch

### 6. Bất động sản (`/dashboard/bat-dong-san`) ✅
**Mô tả**: Quản lý các tài sản bất động sản
**Components đã tạo**:
- ✅ `RealEstateOverview.tsx` - Tổng quan bất động sản
- ✅ `RealEstateList.tsx` - Danh sách bất động sản
- ✅ `RealEstateValue.tsx` - Định giá bất động sản
- ✅ `RealEstateIncome.tsx` - Thu nhập từ bất động sản

## Ghi chú
- Tất cả components phải được đặt trong `src/components/pages/{tên-route}/`
- Page chính chỉ chứa logic routing và state management cơ bản
- Sử dụng alias `@/components/pages/{tên-route}/` để import

