from django.urls import path
from .views import NotesListCreateView, NoteDetailView

urlpatterns = [
    path("",NotesListCreateView.as_view(), name='notes-list-create'),
    path("<int:pk>/", NoteDetailView.as_view(), name='note-detail'),
]