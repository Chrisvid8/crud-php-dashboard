import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ItemService, Item } from './services/item.service';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [CommonModule, FormsModule]
})
export class AppComponent implements OnInit {

  items: Item[] = [];
  filterText: string = '';
  currentPage = 1;
  itemsPerPage = 6;

  newItem: Item = { name: '', description: '', price: 0 };
  selectedItem: Item | null = null;
  modalType: 'add' | 'edit' | 'delete' | null = null;
  validationError: string | null = null;

  constructor(private itemService: ItemService) {}

  ngOnInit(): void {
    this.loadItems();
  }

  loadItems() {
    this.itemService.getItems().subscribe(data => this.items = data);
  }

  filteredItems(): Item[] {
    if (!this.filterText) return this.items;
    return this.items.filter(item =>
      item.name.toLowerCase().includes(this.filterText.toLowerCase()) ||
      item.description.toLowerCase().includes(this.filterText.toLowerCase())
    );
  }

  paginatedItems(): Item[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredItems().slice(start, start + this.itemsPerPage);
  }

  totalPages(): number {
    return Math.ceil(this.filteredItems().length / this.itemsPerPage) || 1;
  }

  prevPage() { if (this.currentPage > 1) this.currentPage--; }
  nextPage() { if (this.currentPage < this.totalPages()) this.currentPage++; }

  // Modal display
  showAddModal() {
    if (!this.newItem.name || !this.newItem.description || this.newItem.price === null) {
      this.validationError = 'Please fill in all fields.';
      return;
    }
    this.validationError = null;
    this.modalType = 'add';
  }

  showEditModal(item: Item) {
    this.selectedItem = { ...item };
    this.modalType = 'edit';
  }

  showDeleteModal(item: Item) {
    this.selectedItem = item;
    this.modalType = 'delete';
  }

  // Modal actions
  confirmAdd() {
    this.itemService.createItem(this.newItem).subscribe(() => {
      this.newItem = { name: '', description: '', price: 0 };
      this.modalType = null;
      this.currentPage = 1;
      this.loadItems();
    });
  }

  confirmUpdate() {
    if (!this.selectedItem) return;
    this.itemService.updateItem(this.selectedItem.id!, this.selectedItem).subscribe(() => {
      this.modalType = null;
      this.selectedItem = null;
      this.loadItems();
    });
  }

  confirmDelete() {
    if (!this.selectedItem) return;
    this.itemService.deleteItem(this.selectedItem.id!).subscribe(() => {
      this.modalType = null;
      this.selectedItem = null;
      this.loadItems();
    });
  }

  cancelModal() {
    this.modalType = null;
    this.selectedItem = null;
    this.validationError = null;
  }
}