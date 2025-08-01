import React, { Fragment, useEffect, useState } from 'react';
import { GetProductList } from '../APIRequest/APIRequest';
import { useSelector } from 'react-redux';
import ReactPaginate from 'react-paginate';

const ProductList = () => {
  const [searchKeyword, setSearchKeyword] = useState("0");
  const [perPage, setPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const AllProduct = useSelector((state) => state.product.AllProduct);
  const Total = useSelector((state) => state.product.Total);

  useEffect(() => {
    GetProductList(currentPage, perPage, searchKeyword);
  }, [currentPage, perPage, searchKeyword]);

  const handlePageClick = (event) => {
    setCurrentPage(event.selected + 1);
  };

  const perPageOnChange = (e) => {
    setPerPage(parseInt(e.target.value));
    setCurrentPage(1);
  };

  const searchKeywordOnChange = (e) => {
    const keyword = e.target.value.trim();
    if (keyword.length === 0) {
      setSearchKeyword("0");
    } else {
      setSearchKeyword(keyword);
    }
    setCurrentPage(1);
  };

  const searchData = () => {
    if (searchKeyword.length === 0) {
      setSearchKeyword("0");
    }
    setCurrentPage(1);
  };

  return (
    <Fragment>
      <div className='container my-5'>
        <div className='row'>
          <div className='col-12'>
            <div className='card'>
              <div className='card-body'>
                <div className='container-fluid'>
                  <div className='row mb-3'>
                    <div className='col-6'>
                      <h5>My Product List</h5>
                    </div>
                    <div className='col-2'>
                      <select
                        onChange={perPageOnChange}
                        className='form-control form-select-sm form-select'
                      >
                        {[5, 10, 20, 30, 50, 100].map((size) => (
                          <option key={size} value={size}>{size} Per Page</option>
                        ))}
                      </select>
                    </div>
                    <div className='col-4'>
                      <div className='input-group'>
                        <input
                          onChange={searchKeywordOnChange}
                          type="text"
                          className='form-control form-control-sm'
                          placeholder='Search...'
                        />
                        <button
                          onClick={searchData}
                          className='btn btn-outline-primary btn-sm'
                          type='button'
                        >
                          Search
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className='row'>
                    <div className='col-12'>
                      <div className='table-responsive data-table'>
                        <table className='table'>
                          <thead className='sticky-top bg-white'>
                            <tr>
                              <th className='text-uppercase text-secondary text-xxs font-weight-bolder opacity-7'>Product</th>
                              <th className='text-uppercase text-secondary text-xxs font-weight-bolder opacity-7 ps-2'>Price</th>
                              <th className='text-center text-uppercase text-secondary text-xxs font-weight-bolder opacity-7'>Stock</th>
                              <th className='text-center text-uppercase text-secondary text-xxs font-weight-bolder opacity-7'>Code</th>
                            </tr>
                          </thead>
                          <tbody>
  {AllProduct.map((item) => (
    <tr key={item._id}>
      <td>
        <div className='d-flex px-2 py-1'>
          <div>
            <img src={item.image} alt="" className='avatar me-3' />
          </div>
          <div className='d-flex flex-column justify-content-center'>
            <h6 className='mb-0 text-xs'>{item.title}</h6>
            <p className='text-xs text-secondary mb-0'>{item.category}</p>
          </div>
        </div>
      </td>
      <td>
        <p className='text-xs fw-bold mb-0'>{item.brand}</p>
        <p className='text-xs text-secondary mb-0'>{item.price} Taka</p>
      </td>
      <td className='text-center'>
        <span className='badge bg-gradient-success'>{item.stock}</span>
      </td>
      <td>
        <span className='text-secondary text-xs fw-bold'>{item.product_code}</span>
      </td>
    </tr>
  ))}
</tbody>

                        </table>
                      </div>
                    </div>

                    <div className='col-12 mt-4'>
                      <nav aria-label='Page navigation'>
                        <ReactPaginate
                          previousLabel="<"
                          nextLabel=">"
                          pageClassName='page-item'
                          pageLinkClassName='page-link'
                          previousClassName='page-item'
                          previousLinkClassName='page-link'
                          nextClassName='page-item'
                          nextLinkClassName='page-link'
                          breakLabel='...'
                          breakClassName='page-item'
                          breakLinkClassName='page-link'
                          pageCount={Math.ceil(Total / perPage)}
                          marginPagesDisplayed={2}
                          pageRangeDisplayed={5}
                          onPageChange={handlePageClick}
                          containerClassName='pagination justify-content-center'
                          activeClassName='active'
                        />
                      </nav>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default ProductList;
